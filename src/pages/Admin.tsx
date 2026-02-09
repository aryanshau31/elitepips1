import { useState } from "react";
import { useContent } from "@/contexts/ContentContext";
import { useToast } from "@/hooks/use-toast";
import { Home, BookOpen, MessageSquare, LogOut, Trash2, Save } from "lucide-react";

const ADMIN_PASSWORD = "elitepips12";

const Admin = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<"home" | "course" | "messages">("home");
  const { content, updateHome, updateCourse, deleteContactMessage } = useContent();
  const { toast } = useToast();

  const [homeForm, setHomeForm] = useState(content.home);
  const [courseForm, setCourseForm] = useState(content.course);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setHomeForm(content.home);
      setCourseForm(content.course);
    } else {
      toast({ title: "Incorrect password", variant: "destructive" });
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <form onSubmit={handleLogin} className="glass-card p-8 w-full max-w-sm space-y-4">
          <div className="text-center">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <span className="text-primary font-bold text-lg">EP</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-sm text-muted-foreground mt-1">Enter password to continue</p>
          </div>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-secondary border border-border/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            placeholder="Password"
          />
          <button type="submit" className="btn-primary-glow w-full py-3 text-sm">Login</button>
        </form>
      </div>
    );
  }

  const tabs = [
    { key: "home" as const, label: "Home Content", icon: Home },
    { key: "course" as const, label: "Course Settings", icon: BookOpen },
    { key: "messages" as const, label: "Messages", icon: MessageSquare },
  ];

  const saveHome = () => {
    updateHome(homeForm);
    toast({ title: "Home content updated!" });
  };

  const saveCourse = () => {
    updateCourse(courseForm);
    toast({ title: "Course settings updated!" });
  };

  const inputClass = "w-full px-4 py-2.5 rounded-lg bg-secondary border border-border/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50";

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-56 border-r border-border/50 bg-card/40 p-4 space-y-2 hidden md:block">
        <div className="flex items-center gap-2 mb-6 px-2">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs">EP</div>
          <span className="font-semibold text-sm text-foreground">Admin</span>
        </div>
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
              tab === t.key ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <t.icon size={16} /> {t.label}
          </button>
        ))}
        <button
          onClick={() => setAuthenticated(false)}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-destructive transition-colors mt-4"
        >
          <LogOut size={16} /> Logout
        </button>
      </aside>

      {/* Mobile tabs */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card/90 backdrop-blur-xl border-t border-border/50 flex z-40">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 py-3 flex flex-col items-center gap-1 text-xs ${tab === t.key ? "text-primary" : "text-muted-foreground"}`}
          >
            <t.icon size={18} />
            {t.label.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Content */}
      <main className="flex-1 p-6 md:p-10 pb-24 md:pb-10 overflow-y-auto">
        {tab === "home" && (
          <div className="max-w-2xl space-y-6">
            <h2 className="font-display text-2xl font-bold text-foreground">Home Content</h2>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Hero Title</label>
              <input value={homeForm.heroTitle} onChange={e => setHomeForm(p => ({ ...p, heroTitle: e.target.value }))} className={inputClass} maxLength={100} />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Hero Subtitle</label>
              <input value={homeForm.heroSubtitle} onChange={e => setHomeForm(p => ({ ...p, heroSubtitle: e.target.value }))} className={inputClass} maxLength={200} />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">About Preview</label>
              <textarea value={homeForm.aboutPreview} onChange={e => setHomeForm(p => ({ ...p, aboutPreview: e.target.value }))} rows={4} className={inputClass + " resize-none"} maxLength={500} />
            </div>
            <button onClick={saveHome} className="btn-primary-glow px-6 py-2.5 text-sm inline-flex items-center gap-2">
              <Save size={16} /> Save Changes
            </button>
          </div>
        )}

        {tab === "course" && (
          <div className="max-w-2xl space-y-6">
            <h2 className="font-display text-2xl font-bold text-foreground">Course Settings</h2>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Course Title</label>
              <input value={courseForm.title} onChange={e => setCourseForm(p => ({ ...p, title: e.target.value }))} className={inputClass} maxLength={150} />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Subtitle</label>
              <input value={courseForm.subtitle} onChange={e => setCourseForm(p => ({ ...p, subtitle: e.target.value }))} className={inputClass} maxLength={200} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Price</label>
                <input value={courseForm.price} onChange={e => setCourseForm(p => ({ ...p, price: e.target.value }))} className={inputClass} maxLength={20} />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Duration</label>
                <input value={courseForm.duration} onChange={e => setCourseForm(p => ({ ...p, duration: e.target.value }))} className={inputClass} maxLength={50} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Features (one per line)</label>
              <textarea
                value={courseForm.features.join("\n")}
                onChange={e => setCourseForm(p => ({ ...p, features: e.target.value.split("\n") }))}
                rows={8}
                className={inputClass + " resize-none"}
              />
            </div>
            <button onClick={saveCourse} className="btn-primary-glow px-6 py-2.5 text-sm inline-flex items-center gap-2">
              <Save size={16} /> Save Changes
            </button>
          </div>
        )}

        {tab === "messages" && (
          <div className="max-w-3xl space-y-6">
            <h2 className="font-display text-2xl font-bold text-foreground">Contact Messages</h2>
            {content.contactMessages.length === 0 ? (
              <p className="text-muted-foreground text-sm">No messages yet.</p>
            ) : (
              <div className="space-y-3">
                {content.contactMessages.map(m => (
                  <div key={m.id} className="glass-card p-5 flex justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-3 mb-1">
                        <span className="font-semibold text-foreground">{m.name}</span>
                        <span className="text-xs text-muted-foreground">{m.date}</span>
                      </div>
                      <div className="text-sm text-muted-foreground mb-1">{m.phone}</div>
                      <p className="text-sm text-foreground/80">{m.message}</p>
                    </div>
                    <button onClick={() => deleteContactMessage(m.id)} className="text-muted-foreground hover:text-destructive shrink-0 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;
