param(
  [ValidateSet("数学", "生物")]
  [string]$Subject = "生物"
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

if (-not ("WpsAutomation.FlowOverlay" -as [type])) {
  Add-Type -Language CSharp -ReferencedAssemblies System.Windows.Forms, System.Drawing -TypeDefinition @"
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Runtime.InteropServices;
using System.Windows.Forms;

namespace WpsAutomation {
  [StructLayout(LayoutKind.Sequential)]
  public struct NativePoint { public int X; public int Y; }

  [StructLayout(LayoutKind.Sequential)]
  public struct NativeRect { public int Left; public int Top; public int Right; public int Bottom; }

  public static class Desktop {
    [DllImport("user32.dll")] private static extern bool GetCursorPos(out NativePoint point);
    [DllImport("user32.dll")] private static extern bool SetCursorPos(int x, int y);
    [DllImport("user32.dll")] private static extern bool GetWindowRect(IntPtr handle, out NativeRect rect);
    [DllImport("user32.dll")] private static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] private static extern bool IsIconic(IntPtr handle);
    [DllImport("user32.dll")] private static extern IntPtr GetAncestor(IntPtr handle, uint flags);
    [DllImport("user32.dll")] private static extern bool SetForegroundWindow(IntPtr handle);

    public static int[] CursorPosition() {
      NativePoint point;
      GetCursorPos(out point);
      return new int[] { point.X, point.Y };
    }

    public static void MoveCursor(int x, int y) { SetCursorPos(x, y); }

    public static int[] WindowBounds(int handle) {
      NativeRect rect;
      if (!GetWindowRect(new IntPtr(handle), out rect)) throw new InvalidOperationException("Cannot read the WPS window position.");
      return new int[] { rect.Left, rect.Top, rect.Right, rect.Bottom };
    }

    private static IntPtr RootWindow(IntPtr handle) {
      IntPtr root = GetAncestor(handle, 2);
      return root == IntPtr.Zero ? handle : root;
    }

    public static int RootWindowHandle(int handle) { return RootWindow(new IntPtr(handle)).ToInt32(); }
    public static bool ActivateWindow(int handle) { return SetForegroundWindow(RootWindow(new IntPtr(handle))); }
    public static bool IsWindowActive(int handle) { return RootWindow(GetForegroundWindow()) == RootWindow(new IntPtr(handle)); }
    public static bool IsWindowMinimized(int handle) { return IsIconic(new IntPtr(handle)); }
  }

  public sealed class FlowOverlay : Form {
    private sealed class Sample {
      public PointF Position;
      public DateTime Time;
      public Sample(PointF position) { Position = position; Time = DateTime.UtcNow; }
    }

    private readonly List<Sample> samples = new List<Sample>();
    private readonly Timer timer = new Timer();
    private readonly IntPtr targetWindow;
    private bool stopHotkeyRegistered;
    private const int StopHotkeyId = 1;
    private const int HotkeyMessage = 0x0312;
    private static readonly Color[] CursorColors = new Color[] {
      Color.FromArgb(80, 168, 255),
      Color.FromArgb(255, 119, 165),
      Color.FromArgb(255, 171, 91),
      Color.FromArgb(155, 117, 220),
      Color.FromArgb(112, 201, 126)
    };

    public FlowOverlay(int windowHandle) {
      targetWindow = new IntPtr(Desktop.RootWindowHandle(windowHandle));
      FormBorderStyle = FormBorderStyle.None;
      ShowInTaskbar = false;
      StartPosition = FormStartPosition.Manual;
      RefreshTargetBounds();
      BackColor = Color.Magenta;
      TransparencyKey = Color.Magenta;
      TopMost = true;
      DoubleBuffered = true;
      timer.Interval = 16;
      timer.Tick += (sender, args) => TrackPointer();
      timer.Start();
    }

    public bool StopHotkeyRegistered { get { return stopHotkeyRegistered; } }

    protected override bool ShowWithoutActivation { get { return true; } }

    protected override CreateParams CreateParams {
      get {
        CreateParams parameters = base.CreateParams;
        parameters.ExStyle |= 0x00000020 | 0x00080000 | 0x08000000;
        return parameters;
      }
    }

    protected override void OnHandleCreated(EventArgs args) {
      base.OnHandleCreated(args);
      stopHotkeyRegistered = RegisterHotKey(Handle, StopHotkeyId, 0x0002 | 0x0004, 0x7B);
    }

    protected override void OnHandleDestroyed(EventArgs args) {
      if (stopHotkeyRegistered) {
        UnregisterHotKey(Handle, StopHotkeyId);
        stopHotkeyRegistered = false;
      }
      base.OnHandleDestroyed(args);
    }

    protected override void WndProc(ref Message message) {
      if (message.Msg == HotkeyMessage && message.WParam.ToInt32() == StopHotkeyId) {
        Close();
        return;
      }
      base.WndProc(ref message);
    }

    [DllImport("user32.dll", SetLastError = true)] private static extern bool RegisterHotKey(IntPtr handle, int id, uint modifiers, uint key);
    [DllImport("user32.dll", SetLastError = true)] private static extern bool UnregisterHotKey(IntPtr handle, int id);

    private void RefreshTargetBounds() {
      if (Desktop.IsWindowMinimized(targetWindow.ToInt32())) return;
      int[] rect = Desktop.WindowBounds(targetWindow.ToInt32());
      int width = Math.Max(1, rect[2] - rect[0]);
      int height = Math.Max(1, rect[3] - rect[1]);
      Rectangle targetBounds = new Rectangle(rect[0], rect[1], width, height);
      if (Bounds != targetBounds) Bounds = targetBounds;
    }

    private void TrackPointer() {
      if (Desktop.IsWindowMinimized(targetWindow.ToInt32())) {
        samples.Clear();
        Invalidate();
        return;
      }
      RefreshTargetBounds();
      if (!Desktop.IsWindowActive(targetWindow.ToInt32())) {
        samples.Clear();
        Invalidate();
        return;
      }
      int[] cursor = Desktop.CursorPosition();
      PointF point = new PointF(cursor[0] - Bounds.Left, cursor[1] - Bounds.Top);
      if (point.X < 0 || point.Y < 0 || point.X >= Bounds.Width || point.Y >= Bounds.Height) {
        samples.Clear();
        Invalidate();
        return;
      }
      if (samples.Count == 0 || Math.Abs(samples[samples.Count - 1].Position.X - point.X) + Math.Abs(samples[samples.Count - 1].Position.Y - point.Y) > 1.2f) {
        samples.Add(new Sample(point));
      }
      while (samples.Count > 36 || (samples.Count > 0 && (DateTime.UtcNow - samples[0].Time).TotalMilliseconds > 720)) samples.RemoveAt(0);
      Invalidate();
    }

    protected override void OnPaint(PaintEventArgs args) {
      base.OnPaint(args);
      if (samples.Count < 2) return;
      Graphics graphics = args.Graphics;
      graphics.SmoothingMode = SmoothingMode.AntiAlias;
      PointF[] points = new PointF[samples.Count];
      for (int index = 0; index < samples.Count; index++) points[index] = samples[index].Position;
      double age = (DateTime.UtcNow - samples[0].Time).TotalMilliseconds;
      int alpha = Math.Max(0, Math.Min(220, (int)(220 * (1 - age / 720))));
      if (alpha == 0) return;

      using (GraphicsPath path = new GraphicsPath()) {
        path.AddCurve(points, 0.42f);
        using (Pen glow = new Pen(Color.FromArgb(alpha / 7, 122, 160, 236), 19f)) {
          glow.StartCap = LineCap.Round; glow.EndCap = LineCap.Round; glow.LineJoin = LineJoin.Round;
          graphics.DrawPath(glow, path);
        }
        using (LinearGradientBrush brush = new LinearGradientBrush(points[0], points[points.Length - 1], Color.Blue, Color.Orange)) {
          ColorBlend blend = new ColorBlend(5);
          blend.Colors = new Color[] {
            Color.FromArgb(alpha / 5, 80, 168, 255),
            Color.FromArgb(alpha, 155, 117, 220),
            Color.FromArgb(alpha, 255, 119, 165),
            Color.FromArgb(alpha, 112, 201, 126),
            Color.FromArgb(alpha / 4, 255, 171, 91)
          };
          blend.Positions = new float[] { 0f, 0.24f, 0.49f, 0.74f, 1f };
          brush.InterpolationColors = blend;
          using (Pen stream = new Pen(brush, 5.2f)) {
            stream.StartCap = LineCap.Round; stream.EndCap = LineCap.Round; stream.LineJoin = LineJoin.Round;
            graphics.DrawPath(stream, path);
          }
        }
        for (int ghost = 0; ghost < CursorColors.Length; ghost++) {
          int pointIndex = points.Length - 1 - ghost * 5;
          if (pointIndex < 0) break;
          double pointAge = (DateTime.UtcNow - samples[pointIndex].Time).TotalMilliseconds;
          int cursorAlpha = Math.Max(0, Math.Min(240, (int)(240 * (1 - pointAge / 720))));
          DrawCursor(graphics, points[pointIndex], CursorColors[ghost], cursorAlpha);
        }
      }
    }

    private static void DrawCursor(Graphics graphics, PointF position, Color color, int alpha) {
      if (alpha <= 0) return;
      PointF[] arrow = new PointF[] {
        new PointF(0f, 0f), new PointF(0f, 21f), new PointF(5.5f, 15.5f),
        new PointF(10f, 24f), new PointF(14f, 22f), new PointF(10f, 14f),
        new PointF(18f, 13f)
      };
      GraphicsState state = graphics.Save();
      graphics.TranslateTransform(position.X - 3f, position.Y - 3f);
      using (SolidBrush fill = new SolidBrush(Color.FromArgb(alpha, color)))
      using (Pen outline = new Pen(Color.FromArgb(Math.Min(255, alpha + 35), Color.White), 1.2f)) {
        graphics.FillPolygon(fill, arrow);
        graphics.DrawPolygon(outline, arrow);
      }
      graphics.Restore(state);
    }

    protected override void Dispose(bool disposing) {
      if (disposing) timer.Dispose();
      base.Dispose(disposing);
    }
  }
}
"@
}

$mathChoiceBank = @(
  @{ Prompt = "集合 A={1,2,3}，B={2,3,4}，则 A∩B="; Options = @("{1,4}", "{2,3}", "{1,2,3,4}", "∅") },
  @{ Prompt = "函数 f(x)=x² 的导数为"; Options = @("x", "2x", "x²", "2") },
  @{ Prompt = "sin 30° 的值为"; Options = @("0", "1/2", "√2/2", "1") },
  @{ Prompt = "等差数列 aₙ=3n+2 的公差为"; Options = @("2", "3", "5", "n") },
  @{ Prompt = "直线 y=2x+1 的斜率为"; Options = @("1", "2", "-1", "1/2") },
  @{ Prompt = "log₂8 的值为"; Options = @("2", "3", "4", "8") },
  @{ Prompt = "抛物线 y=x² 在 x=1 处的切线斜率为"; Options = @("1", "2", "3", "4") },
  @{ Prompt = "连续抛掷一枚均匀硬币一次，正面朝上的概率为"; Options = @("1/4", "1/3", "1/2", "1") },
  @{ Prompt = "不等式 x²<4 的解集为"; Options = @("(-∞,-2)∪(2,+∞)", "(-2,2)", "(-2,2]", "[-2,2]") },
  @{ Prompt = "从 5 个不同元素中任选 2 个，不同选法的种数为"; Options = @("5", "10", "20", "25") },
  @{ Prompt = "向量 a=(1,2)，b=(2,-1)，则 a·b="; Options = @("-4", "0", "2", "4") },
  @{ Prompt = "函数 y=2ˣ 的图像经过点"; Options = @("(0,0)", "(0,1)", "(1,1)", "(-1,2)") },
  @{ Prompt = "若复数 z=1+i，则 |z|="; Options = @("1", "√2", "2", "2√2") },
  @{ Prompt = "半径为 3 的圆的面积为"; Options = @("3π", "6π", "9π", "12π") }
)
$mathFillBank = @(
  "展开式 (x-1)² 中 x 的系数为",
  "等差数列首项为 2、公差为 3，则第 5 项为",
  "圆 x²+y²=9 的半径为",
  "方程 2ˣ=16 的解为 x=",
  "函数 f(x)=x³ 的导数为",
  "二项式 (1+x)³ 中 x² 项的系数为",
  "若向量 a=(3,4)，则 |a|="
)
$mathShortBank = @(
  @{ Prompt = "解不等式：2x-3>5。"; Lines = 3 },
  @{ Prompt = "已知等差数列 {aₙ} 的首项 a₁=2，公差 d=3，求前 10 项和 S₁₀。"; Lines = 4 },
  @{ Prompt = "求函数 f(x)=x²-4x+3 的最小值，并写出取得最小值时 x 的值。"; Lines = 4 },
  @{ Prompt = "某班 5 名学生的数学成绩为 70、80、80、90、100，求这组数据的平均数和中位数。"; Lines = 4 }
)
$biologyChoiceBank = @(
  @{ Prompt = "线粒体内膜向内折叠形成"; Options = @("基粒", "嵴", "类囊体", "中心体") },
  @{ Prompt = "细胞膜的基本支架是"; Options = @("蛋白质双层", "磷脂双分子层", "纤维素层", "糖类分子层") },
  @{ Prompt = "酶提高化学反应速率的主要原因是"; Options = @("提供反应所需能量", "降低反应活化能", "改变反应平衡点", "增加生成物种类") },
  @{ Prompt = "有丝分裂后期染色体数目暂时加倍的原因是"; Options = @("DNA 复制", "着丝粒分裂", "核膜消失", "细胞质分裂") },
  @{ Prompt = "基因型 Aa 的个体自交，后代显性性状个体比例通常为"; Options = @("1/4", "1/2", "3/4", "1") },
  @{ Prompt = "生态系统能量流动的特点是"; Options = @("循环流动、逐级递增", "单向流动、逐级递减", "单向流动、逐级递增", "循环流动、逐级递减") },
  @{ Prompt = "植物向光性产生的主要原因是"; Options = @("向光侧生长素多且伸长快", "背光侧生长素较多且伸长快", "两侧细胞分裂均停止", "背光侧生长素全部分解") },
  @{ Prompt = "体液免疫过程中，能够分泌抗体的细胞是"; Options = @("吞噬细胞", "T 细胞", "浆细胞", "记忆细胞") },
  @{ Prompt = "DNA 复制中，A 与 T 配对、G 与"; Options = @("A", "T", "C", "U") },
  @{ Prompt = "光合作用光反应释放的氧气主要来自"; Options = @("二氧化碳", "水", "葡萄糖", "叶绿素") },
  @{ Prompt = "生态系统中的分解者主要将有机物分解为"; Options = @("氧气和葡萄糖", "无机物", "蛋白质", "光能") },
  @{ Prompt = "血糖浓度升高时，通常增加分泌以降低血糖的激素是"; Options = @("胰岛素", "胰高血糖素", "肾上腺素", "甲状腺激素") },
  @{ Prompt = "生物进化的实质是种群中"; Options = @("个体数量改变", "基因频率改变", "性状种类改变", "出生率改变") },
  @{ Prompt = "探究温度对酶活性的影响时，应保持相同的条件是"; Options = @("温度和反应时间", "酶种类、底物浓度和 pH", "温度和酶种类", "底物浓度和温度") }
)
$biologyFillBank = @(
  "光合作用光反应中，水分解产生的气体是",
  "有氧呼吸第一阶段的场所是细胞质",
  "DNA 分子中，与腺嘌呤互补配对的碱基是",
  "植物细胞发生质壁分离时，原生质层相当于",
  "食物链中能量流动的起点是生产者通过光合作用固定的",
  "基因型为 Aa 的个体产生两种配子，其比例通常为",
  "抗体的化学本质通常是"
)
$biologyShortBank = @(
  @{ Prompt = "简述有氧呼吸与无氧呼吸的第一阶段在场所和过程上的共同点。"; Lines = 4 },
  @{ Prompt = "某植物在光照突然减弱后，短时间内叶绿体中 ATP 供应减少。分析这对 C₃ 还原和 C₃ 含量的影响。"; Lines = 5 },
  @{ Prompt = "探究光照强度对植物光合速率的影响时，应控制哪两个无关变量？设置重复实验有什么作用？"; Lines = 5 },
  @{ Prompt = "某生态系统中，植食性昆虫同化能量为 1 000 kJ，按 10% 传递效率估算，其上一级消费者最多获得多少能量？写出计算过程。"; Lines = 4 }
)

if ($Subject -eq "生物") {
  $choiceBank = $biologyChoiceBank
  $fillBank = $biologyFillBank
  $shortBank = $biologyShortBank
} else {
  $choiceBank = $mathChoiceBank
  $fillBank = $mathFillBank
  $shortBank = $mathShortBank
}
$paperLines = [System.Collections.Generic.List[object]]::new()
function Add-PaperLine {
  param([string]$Text, [int]$Size = 11, [bool]$Bold = $false, [int]$Alignment = 0)
  $paperLines.Add([pscustomobject]@{ Text = $Text; Size = $Size; Bold = $Bold; Alignment = $Alignment })
}

$choices = @(Get-Random -InputObject $choiceBank -Count 10)
$fills = @(Get-Random -InputObject $fillBank -Count 4)
$shorts = @(Get-Random -InputObject $shortBank -Count 2)
Add-PaperLine "高中${Subject}随机练习卷" 20 $true 1
Add-PaperLine "考试时间：90 分钟　　　　　　　　　试卷满分：100 分" 11 $false 1
Add-PaperLine "学校：________________　班级：________　姓名：________　考号：____________"
Add-PaperLine "注意事项：本试卷仅含试题，不含答案与解析。" 10
Add-PaperLine "一、单项选择题（本大题共 10 小题，每小题 4 分，共 40 分）" 13 $true
for ($index = 0; $index -lt $choices.Count; $index++) {
  $question = $choices[$index]
  Add-PaperLine "$($index + 1). $($question.Prompt)（4分）"
  Add-PaperLine "A. $($question.Options[0])　　B. $($question.Options[1])　　C. $($question.Options[2])　　D. $($question.Options[3])" 10
}
Add-PaperLine "二、填空题（本大题共 4 小题，每小题 5 分，共 20 分）" 13 $true
for ($index = 0; $index -lt $fills.Count; $index++) {
  Add-PaperLine "$($index + 11). $($fills[$index])（5分）"
  Add-PaperLine "答：____________________________________________________________" 10
}
Add-PaperLine "三、解答题（本大题共 2 小题，每小题 20 分，共 40 分）" 13 $true
for ($index = 0; $index -lt $shorts.Count; $index++) {
  Add-PaperLine "$($index + 15). $($shorts[$index].Prompt)（20分）"
  for ($line = 0; $line -lt $shorts[$index].Lines; $line++) {
    Add-PaperLine "________________________________________________________________" 10
  }
}
Add-PaperLine "本卷结束，请认真检查。" 11 $true 1

$outputDirectory = Join-Path $PSScriptRoot "generated-papers"
New-Item -ItemType Directory -Path $outputDirectory -Force | Out-Null
$outputPath = Join-Path $outputDirectory ("高中{0}随机练习卷-{1}.docx" -f $Subject, (Get-Date -Format "yyyyMMdd-HHmmss"))
$initialPointer = [WpsAutomation.Desktop]::CursorPosition()
$app = $null
$originalDisplayAlerts = $null
$document = $null
$overlay = $null

try {
  try {
    $app = [System.Runtime.InteropServices.Marshal]::GetActiveObject("Kwps.Application")
  } catch [System.Runtime.InteropServices.COMException] {
    $app = New-Object -ComObject Kwps.Application
  }
  $originalDisplayAlerts = $app.DisplayAlerts
  $app.Visible = $true
  $app.DisplayAlerts = 0
  $app.WindowState = 1
  $document = $app.Documents.Add()
  $windowHandle = [int]$app.ActiveWindow.Hwnd
  $app.ActiveWindow.Activate()
  [void][WpsAutomation.Desktop]::ActivateWindow($windowHandle)
  $overlay = [WpsAutomation.FlowOverlay]::new($windowHandle)
  $overlay.Show()
  [System.Windows.Forms.Application]::DoEvents()

  $window = [WpsAutomation.Desktop]::WindowBounds([int]$app.ActiveWindow.Hwnd)
  $width = [Math]::Max(1, $window[2] - $window[0])
  $height = [Math]::Max(1, $window[3] - $window[1])
  $selection = $app.Selection
  $lineNumber = 0

  foreach ($paperLine in $paperLines) {
    $selection.Font.Name = "宋体"
    $selection.Font.Size = $paperLine.Size
    $selection.Font.Bold = if ($paperLine.Bold) { -1 } else { 0 }
    $selection.ParagraphFormat.Alignment = $paperLine.Alignment
    $characters = $paperLine.Text.ToCharArray()
    for ($characterIndex = 0; $characterIndex -lt $characters.Length; $characterIndex++) {
      $selection.TypeText([string]$characters[$characterIndex])
      if (($characterIndex % 2) -eq 0) {
        $progress = ($characterIndex + 1) / [Math]::Max(1, $characters.Length)
        $x = [int]($window[0] + $width * (0.32 + 0.36 * $progress))
        $y = [int]($window[1] + 180 + (($lineNumber % 27) * ($height - 250) / 27) + [Math]::Sin($progress * [Math]::PI) * 3)
        [WpsAutomation.Desktop]::MoveCursor($x, $y)
        [System.Windows.Forms.Application]::DoEvents()
        Start-Sleep -Milliseconds 8
      }
    }
    $selection.TypeParagraph()
    $lineNumber++
    [System.Windows.Forms.Application]::DoEvents()
    Start-Sleep -Milliseconds 32
  }

  $document.SaveAs2($outputPath, 16)
  [System.Windows.Forms.Application]::DoEvents()
  if (-not $overlay.StopHotkeyRegistered) { throw "无法注册效果关闭快捷键 Ctrl+Shift+F12。" }
  Write-Output "WPS 试卷已生成并保持打开：$outputPath"
  Write-Output "彩色箭头流线效果会持续覆盖在 WPS 窗口；按 Ctrl+Shift+F12 关闭效果。"
  [System.Windows.Forms.Application]::Run($overlay)
} finally {
  if ($overlay -ne $null) {
    $overlay.Close()
    $overlay.Dispose()
  }
  [WpsAutomation.Desktop]::MoveCursor($initialPointer[0], $initialPointer[1])
  if ($document -ne $null) { [void][Runtime.InteropServices.Marshal]::ReleaseComObject($document) }
  if ($app -ne $null) {
    if ($null -ne $originalDisplayAlerts) { $app.DisplayAlerts = $originalDisplayAlerts }
    [void][Runtime.InteropServices.Marshal]::ReleaseComObject($app)
  }
}
