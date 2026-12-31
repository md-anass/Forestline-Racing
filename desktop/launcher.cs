// One file to hand on: it carries the game, unpacks it on the first start and then only starts it.
using System; using System.Diagnostics; using System.Drawing; using System.IO; using System.IO.Compression; using System.Reflection; using System.Security.AccessControl; using System.Security.Principal; using System.Threading; using System.Windows.Forms;
[assembly: AssemblyTitle("Frostline")] [assembly: AssemblyProduct("Frostline")] [assembly: AssemblyVersion("VERSION.0")]
static class Launcher {
  const string Id = "BUILD";
  [STAThread] static void Main() {
    bool first; using (var only = new Mutex(true, "FrostlineLauncher", out first)) {
      if (!first) return;
      string root = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Frostline", "versions"), dir = Path.Combine(root, Id), exe = Path.Combine(dir, "Frostline.exe");
      try {
        if (!File.Exists(exe)) { Application.EnableVisualStyles(); Unpack(root, dir); }
        var p = Process.Start(new ProcessStartInfo(exe) { WorkingDirectory = dir, UseShellExecute = false }); if (p.WaitForExit(5000) && p.ExitCode != 0) throw new Exception("The game closed right after its start (code " + p.ExitCode.ToString("X") + ").");
        // older versions are not needed any more; saved games are kept elsewhere
        foreach (var d in Directory.GetDirectories(root)) if (d != dir && Path.GetFileName(d).StartsWith("v")) try { string old = Path.Combine(root, "v-old-" + Guid.NewGuid().ToString("N").Substring(0, 8)); Directory.Move(d, old); /* fails while that version is still open: then it stays whole */ Directory.Delete(old, true); } catch { }
      } catch (Exception e) { MessageBox.Show("Frostline could not start.\n\n" + e.Message, "Frostline", MessageBoxButtons.OK, MessageBoxIcon.Error); }
    }
  }
  // The browser engine keeps pages in a Windows sandbox, and that sandbox must be able to read the program's own files (as it can in Program Files). Reading only, this folder only.
  static void Readable(string dir) { var a = Directory.GetAccessControl(dir); a.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier("S-1-15-2-1"), FileSystemRights.ReadAndExecute, InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit, PropagationFlags.None, AccessControlType.Allow)); Directory.SetAccessControl(dir, a); }
  static void Unpack(string root, string dir) {
    Exception bad = null; var f = new Form { Text = "Frostline", ClientSize = new Size(380, 84), FormBorderStyle = FormBorderStyle.FixedDialog, StartPosition = FormStartPosition.CenterScreen, ControlBox = false };
    var bar = new ProgressBar { Left = 20, Top = 44, Width = 340, Height = 16, Maximum = 1000 }; f.Controls.Add(new Label { Text = "Preparing the game. This happens only once.", Left = 18, Top = 16, Width = 344 }); f.Controls.Add(bar);
    var t = new Thread(() => { string part = dir + ".part"; try {
      if (Directory.Exists(part)) Directory.Delete(part, true); Directory.CreateDirectory(part); Readable(part); string full = Path.GetFullPath(part) + Path.DirectorySeparatorChar;
      using (var s = Assembly.GetExecutingAssembly().GetManifestResourceStream("game.zip")) using (var z = new ZipArchive(s, ZipArchiveMode.Read)) { long all = 0, done = 0; foreach (var e in z.Entries) all += e.Length;
        foreach (var e in z.Entries) { string to = Path.GetFullPath(Path.Combine(part, e.FullName)); if (!to.StartsWith(full)) throw new IOException("Bad file name"); if (e.FullName.EndsWith("/")) { Directory.CreateDirectory(to); continue; } Directory.CreateDirectory(Path.GetDirectoryName(to)); e.ExtractToFile(to, true); done += e.Length; int v = (int)(done * 1000 / all); f.BeginInvoke((Action)(() => { bar.Value = v; })); } }
      if (Directory.Exists(dir)) Directory.Delete(dir, true); Directory.Move(part, dir);
    } catch (Exception e) { bad = e; try { Directory.Delete(part, true); } catch { } } f.BeginInvoke((Action)f.Close); });
    f.Shown += (o, e) => t.Start(); Application.Run(f); if (bad != null) throw bad;
  }
}
