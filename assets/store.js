/* =========================================================
   DIKSHIT ENTERPRISES — Data layer
   Supabase (live) ya localStorage (demo) — dono same API.
   ========================================================= */
(function () {
  const cfg = window.DE_CONFIG || {};
  const CONFIGURED = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY);
  const LIVE = CONFIGURED && !!window.supabase;
  const BROKEN = CONFIGURED && !window.supabase; // keys hain par library load nahi hui
  if (BROKEN) console.error("Supabase JS failed to load — enquiries will fall back to email.");
  const sb = LIVE ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;
  const BUCKET = cfg.STORAGE_BUCKET || "media";

  /* ---------- Default (genuine) content ---------- */
  const SAMPLE = (n) => "sample:" + n; // rendered as labelled SVG illustration
  // Free reference photos from Unsplash (unsplash.com/license) — NOT actual company projects
  const U = (id, w) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + (w || 1200) + "&q=70";

  const DEFAULTS = {
    profile: {
      name: "DIKSHIT ENTERPRISES",
      name_hi: "दीक्षित इन्टरप्राईजेस",
      category: "GOVT. CIVIL CONTRACTOR",
      tagline: "Complete Construction Solutions",
      support: "Engineer Support",
      intro_hi: "हमारे यहां सभी प्रकार के कंस्ट्रक्शन का कार्य किया जाता है",
      about:
        "DIKSHIT ENTERPRISES is a Govt. civil contractor based in Bhopal, Madhya Pradesh. We take up house construction and all types of civil construction work — RCC, tiles, marble and Kota stone work, renovation and labour contracts — with engineer support on site. Work is undertaken both with material and without material, as the client prefers.",
      established: "",   // keep empty until confirmed
      experience: ""     // keep empty until confirmed
    },
    contact: {
      location: "Bhopal, Madhya Pradesh, India",
      email: "dikshitenterprisespro@gmail.com",
      persons: [
        { name: "थान सिंह जी", phone: "+91 843 5127 880" },
        { name: "सुनील", phone: "+91 888 9329 260" },
        { name: "आकाश", phone: "+91 780 5013 518" }
      ],
      whatsapp: "" // e.g. "+918435127880" — sirf verify hone ke baad bharo
    },
    services: [
      { title: "House Construction Work", icon: "house", image: U("1605276374104-dee2a0ed3cd6"), desc: "New house construction from foundation to finishing, executed with engineer support." },
      { title: "All Types of Civil Construction", icon: "crane", image: U("1541888894402-f3b1af908be4"), desc: "Residential, commercial and government civil works of every scale." },
      { title: "RCC Work", icon: "rcc", image: U("1508450859948-4e04fabaa4ea"), desc: "Footings, columns, beams, slabs and other reinforced cement concrete work." },
      { title: "Tiles Work", icon: "tiles", image: U("1584354273341-3eb96574e5be"), desc: "Floor and wall tiling for homes, offices and commercial spaces." },
      { title: "Marble Work", icon: "marble", image: U("1706629503571-c165023a7792"), desc: "Marble flooring, steps, cladding and polishing." },
      { title: "Kota Stone Work", icon: "kota", image: U("1616179058441-37aa58affac8"), desc: "Durable Kota stone flooring for indoor and outdoor areas." },
      { title: "Renovation Work", icon: "renovate", image: U("1517581177682-a085bb7ffb15"), desc: "Repair, remodelling and upgrading of existing buildings." },
      { title: "Labour Contract", icon: "labour", image: U("1582540730843-f4418d96ccbe"), desc: "Skilled and unskilled labour supplied on contract for your site." }
    ],
    material: {
      with: {
        title: "Construction With Material",
        points: [
          "We arrange construction material along with labour",
          "One contract for material + workmanship",
          "Engineer support during execution",
          "Suitable when you want a complete, managed job"
        ]
      },
      without: {
        title: "Construction Without Material",
        points: [
          "You provide the material, we provide workmanship",
          "Labour and execution as per your requirement",
          "Engineer support during execution",
          "Suitable when you prefer to buy material yourself"
        ]
      }
    },
    banners: [
      { title: "Complete Construction Solutions", subtitle: "Govt. Civil Contractor in Bhopal — house construction, RCC, tiles, marble, Kota stone, renovation & labour contract.", image: U("1504307651254-35680f356dfd", 1920) }
    ],
    testimonials: [], // genuine reviews only — empty = section hidden
    seo: {
      title: "DIKSHIT ENTERPRISES | Govt. Civil Contractor in Bhopal",
      description: "DIKSHIT ENTERPRISES (दीक्षित इन्टरप्राईजेस) — Govt. civil contractor in Bhopal, Madhya Pradesh. House construction, RCC, tiles, marble, Kota stone, renovation and labour contract work, with or without material.",
      keywords: "civil contractor Bhopal, house construction Bhopal, RCC work Bhopal, labour contract Bhopal, marble work, Kota stone work, renovation Bhopal, Dikshit Enterprises",
      og_image: ""
    }
  };

  const RD = "Reference photo for visual purpose only — not an actual company project. Actual project photos will be added here.";
  const DEFAULT_PROJECTS = [
    { id: "s1", title: "Residential House", category: "House Construction", location: "", description: RD, image_url: U("1580587771525-78b9dba3b914"), before_url: "", after_url: "", is_sample: true, sort: 1 },
    { id: "s2", title: "RCC Frame Structure", category: "RCC Work", location: "", description: RD, image_url: U("1531834685032-c34bf0d84c77"), before_url: "", after_url: "", is_sample: true, sort: 2 },
    { id: "s3", title: "Marble Flooring", category: "Tiles / Marble / Kota", location: "", description: RD, image_url: U("1706629503586-2731f65587ae"), before_url: "", after_url: "", is_sample: true, sort: 3 },
    { id: "s4", title: "Interior Renovation (Before / After)", category: "Renovation", location: "", description: "Reference before-and-after layout — drag the slider to compare. Not an actual company project.", image_url: "", before_url: U("1634586648651-f1fb9ec10d90"), after_url: U("1554995207-c18c203602cb"), is_sample: true, sort: 4 },
    { id: "s5", title: "Steel Reinforcement (Rebar)", category: "RCC Work", location: "", description: RD, image_url: U("1530863506128-dc9eb5c3e0fc"), before_url: "", after_url: "", is_sample: true, sort: 5 },
    { id: "s6", title: "Modern Home Exterior", category: "House Construction", location: "", description: RD, image_url: U("1605146769289-440113cc3d00"), before_url: "", after_url: "", is_sample: true, sort: 6 },
    { id: "s7", title: "Floor Tiling", category: "Tiles / Marble / Kota", location: "", description: RD, image_url: U("1614598632980-35ee54daa5b9"), before_url: "", after_url: "", is_sample: true, sort: 7 },
    { id: "s8", title: "Site Work in Progress", category: "Civil Construction", location: "", description: RD, image_url: U("1587582423116-ec07293f0395"), before_url: "", after_url: "", is_sample: true, sort: 8 }
  ];

  const KEYS = Object.keys(DEFAULTS);
  const LS = (k) => "de_" + k;
  const lsGet = (k, d) => { try { const v = localStorage.getItem(LS(k)); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(LS(k), JSON.stringify(v)); return true; } catch (e) { alert("Browser storage full. Demo mode mein badi images save nahi hoti — Supabase connect karo."); return false; } };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const merge = (d, v) => (v && typeof v === "object" && !Array.isArray(v) && !Array.isArray(d)) ? Object.assign({}, d, v) : (v ?? d);

  const Store = {
    LIVE, BROKEN, CONFIGURED, sb, DEFAULTS,

    async getContent() {
      const out = JSON.parse(JSON.stringify(DEFAULTS));
      if (LIVE) {
        const { data, error } = await sb.from("site_content").select("key,value");
        if (!error && data) data.forEach((r) => { if (r.key in out) out[r.key] = merge(out[r.key], r.value); });
      } else {
        KEYS.forEach((k) => { out[k] = merge(out[k], lsGet(k, null)); });
      }
      return out;
    },
    async saveContent(key, value) {
      if (LIVE) {
        const { error } = await sb.from("site_content").upsert({ key, value, updated_at: new Date().toISOString() });
        if (error) throw error;
      } else lsSet(key, value);
    },

    async getProjects() {
      if (LIVE) {
        const { data, error } = await sb.from("projects").select("*").order("sort", { ascending: true }).order("created_at", { ascending: false });
        if (error) return [];
        return data.length ? data : DEFAULT_PROJECTS;
      }
      return lsGet("projects", DEFAULT_PROJECTS);
    },
    async saveProject(p) {
      if (LIVE) {
        const row = Object.assign({}, p); if (!row.id || String(row.id).startsWith("s")) delete row.id;
        const { error } = await sb.from("projects").upsert(row);
        if (error) throw error;
      } else {
        const list = lsGet("projects", DEFAULT_PROJECTS);
        if (!p.id) { p.id = uid(); list.push(p); } else { const i = list.findIndex((x) => x.id === p.id); i >= 0 ? (list[i] = p) : list.push(p); }
        lsSet("projects", list);
      }
    },
    async deleteProject(id) {
      if (LIVE) { const { error } = await sb.from("projects").delete().eq("id", id); if (error) throw error; }
      else lsSet("projects", lsGet("projects", DEFAULT_PROJECTS).filter((x) => x.id !== id));
    },

    async addEnquiry(e) {
      if (BROKEN) throw new Error("backend unavailable");
      e.status = "new";
      if (LIVE) { const { error } = await sb.from("enquiries").insert(e); if (error) throw error; }
      else { const l = lsGet("enquiries", []); e.id = uid(); e.created_at = new Date().toISOString(); l.unshift(e); lsSet("enquiries", l); }
    },
    async getEnquiries() {
      if (LIVE) { const { data } = await sb.from("enquiries").select("*").order("created_at", { ascending: false }); return data || []; }
      return lsGet("enquiries", []);
    },
    async updateEnquiry(id, patch) {
      if (LIVE) { const { error } = await sb.from("enquiries").update(patch).eq("id", id); if (error) throw error; }
      else { const l = lsGet("enquiries", []); const x = l.find((r) => r.id === id); if (x) Object.assign(x, patch); lsSet("enquiries", l); }
    },
    async deleteEnquiry(id) {
      if (LIVE) { const { error } = await sb.from("enquiries").delete().eq("id", id); if (error) throw error; }
      else lsSet("enquiries", lsGet("enquiries", []).filter((r) => r.id !== id));
    },

    /* Image upload: Supabase Storage (live) / compressed dataURL (demo) */
    async uploadImage(file) {
      const blob = await compress(file, LIVE ? 1800 : 1000, LIVE ? 0.82 : 0.7);
      if (LIVE) {
        const path = "uploads/" + uid() + ".jpg";
        const { error } = await sb.storage.from(BUCKET).upload(path, blob, { contentType: "image/jpeg", upsert: false });
        if (error) throw error;
        return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
      }
      return await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(blob); });
    },

    /* Auth */
    async login(email, password) {
      if (!LIVE) return { demo: true };
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error; return data;
    },
    async session() { if (!LIVE) return null; const { data } = await sb.auth.getSession(); return data.session; },
    async logout() { if (LIVE) await sb.auth.signOut(); },

    exportAll() { const o = {}; KEYS.concat(["projects", "enquiries"]).forEach((k) => (o[k] = lsGet(k, null))); return o; },
    importAll(o) { Object.keys(o).forEach((k) => o[k] != null && lsSet(k, o[k])); },
    resetDemo() { KEYS.concat(["projects", "enquiries"]).forEach((k) => localStorage.removeItem(LS(k))); }
  };

  function compress(file, max, q) {
    return new Promise((res, rej) => {
      const img = new Image(); const url = URL.createObjectURL(file);
      img.onload = () => {
        let { width: w, height: h } = img; const s = Math.min(1, max / Math.max(w, h));
        const c = document.createElement("canvas"); c.width = Math.round(w * s); c.height = Math.round(h * s);
        const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob((b) => { URL.revokeObjectURL(url); b ? res(b) : rej(new Error("compress failed")); }, "image/jpeg", q);
      };
      img.onerror = rej; img.src = url;
    });
  }

  /* Labelled sample architectural illustrations (SVG, no external files) */
  Store.sampleSVG = function (n) {
    const sky = ["#dff1fb", "#e8eef2", "#eaf6fd", "#f0f3f5"][(n - 1) % 4];
    const scenes = {
      1: `<rect x="70" y="120" width="260" height="130" fill="#fff" stroke="#5E7F8F" stroke-width="3"/><polygon points="55,125 200,50 345,125" fill="#2BA3DC"/><rect x="100" y="150" width="50" height="40" fill="#bfe3f5" stroke="#5E7F8F" stroke-width="2"/><rect x="250" y="150" width="50" height="40" fill="#bfe3f5" stroke="#5E7F8F" stroke-width="2"/><rect x="180" y="180" width="40" height="70" fill="#5E7F8F"/>`,
      2: `<g stroke="#5E7F8F" stroke-width="6">${[90,160,230,300].map(x=>`<line x1="${x}" y1="250" x2="${x}" y2="70"/>`).join("")}</g><g fill="#2BA3DC">${[70,130,190].map(y=>`<rect x="80" y="${y}" width="230" height="10"/>`).join("")}</g><line x1="340" y1="250" x2="340" y2="40" stroke="#0E2A3B" stroke-width="4"/><line x1="250" y1="40" x2="370" y2="40" stroke="#0E2A3B" stroke-width="4"/><line x1="280" y1="40" x2="280" y2="80" stroke="#0E2A3B" stroke-width="2"/>`,
      3: `<polygon points="20,250 380,250 300,120 100,120" fill="#fff"/>${[0,1,2,3,4].map(i=>`<line x1="${100+i*50}" y1="120" x2="${20+i*90}" y2="250" stroke="#9fb3bd" stroke-width="2"/>`).join("")}${[150,185,220].map(y=>`<line x1="${100-(y-120)*0.62}" y1="${y}" x2="${300+(y-120)*0.62}" y2="${y}" stroke="#9fb3bd" stroke-width="2"/>`).join("")}<rect x="100" y="40" width="200" height="80" fill="#2BA3DC" opacity=".25"/>`,
      4: `<rect x="70" y="120" width="260" height="130" fill="#d7dde0" stroke="#5E7F8F" stroke-width="3" stroke-dasharray="8 6"/><polygon points="55,125 200,60 345,125" fill="#9fb3bd"/><path d="M110 160 l30 40 M260 150 l-20 50 M200 140 l10 30" stroke="#5E7F8F" stroke-width="3"/><rect x="180" y="190" width="40" height="60" fill="#8a9aa3"/>`
    };
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${sky}"/><rect y="250" width="400" height="50" fill="#cfd8dc"/>${scenes[n] || scenes[1]}<rect x="10" y="10" width="150" height="26" rx="13" fill="#0E2A3B" opacity=".85"/><text x="85" y="28" font-family="Arial" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">SAMPLE IMAGE</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };
  Store.U = U;
  Store.PHOTOS = {
    about: U("1503387762-592deb58ef4e", 1000),
    with: U("1574757987642-5755f0839101", 1000),
    without: U("1563166423-482a8c14b2d6", 1000)
  };
  /* srcset for Unsplash URLs (fast on mobile) */
  Store.srcset = (u) => (u && u.includes("images.unsplash.com")) ? [480, 800, 1200, 1800].map((w) => u.replace(/([?&])w=\d+/, "$1w=" + w) + " " + w + "w").join(", ") : "";
  Store.img = (u) => (u && u.startsWith("sample:") ? Store.sampleSVG(+u.split(":")[1]) : u);

  window.DEStore = Store;
})();
