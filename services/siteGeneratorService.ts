// services/siteGeneratorService.ts

// The JSON structure from site.json
interface SiteConfig {
    company_name?: string;
    slogan?: string;
    description?: string;
    services?: { title: string; description: string }[];
    address?: string;
    phone?: string;
    email?: string;
    whatsapp?: string;
    cores?: {
        primary?: string;
        secondary?: string;
        background?: string;
        text?: string;
    };
    sitemap?: string[];
    pages?: {
        [key: string]: any;
    };
    seo?: {
        meta_title?: string;
        meta_description?: string;
    };
    layout?: {
        hero_section?: any;
        footer?: any;
        cta?: any;
    };
    scripts?: {
        edit_mode?: any;
        whatsapp_button?: any;
    };
}

// Helper to safely get values
const safe = (v: any, fallback: any = '') => (v === undefined || v === null) ? fallback : v;

// Map page names to filenames
const toFilename = (pageName: string): string => {
    const map: { [key: string]: string } = { 'home': 'index.html', 'index': 'index.html' };
    const key = pageName.toLowerCase();
    return map[key] || `${key.replace(/\s+/g, '-')}.html`;
}

// Render functions from generator.js
const renderNavbar = (site: SiteConfig): string => {
    const companyName = safe(site.company_name);
    const menuItems = site.sitemap || [];
    const items = menuItems.map(it => {
        const href = toFilename(it);
        return `<li class="nav-item"><a class="nav-link" href="${href}">${it}</a></li>`;
    }).join('\n');
    return `
<nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
  <div class="container">
    <a class="navbar-brand fw-bold" href="index.html">${companyName}</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navMenu">
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        ${items}
      </ul>
    </div>
  </div>
</nav>`;
}

const renderFooter = (site: SiteConfig): string => {
    const footer = site.layout?.footer || {};
    const text = safe(footer.text, `© ${new Date().getFullYear()} ${safe(site.company_name)}`);
    const linksHtml = (footer.links || []).map((l: string) => `<a class="text-decoration-none mx-2" href="#">${l}</a>`).join('');
    const socials = footer.social_icons || [];
    const socialHtml = socials.map((s: string) => `<a href="#" class="text-muted mx-2" aria-label="${s}"><i class="fab fa-${s}"></i></a>`).join('');
    return `
<footer class="bg-light py-4 mt-auto">
  <div class="container text-center">
    <p class="mb-2 small text-muted">${text}</p>
    <div class="mb-2">${linksHtml}</div>
    <div>${socialHtml}</div>
  </div>
</footer>`;
}

const renderWhatsAppButton = (site: SiteConfig): string => {
    const waLink = site.whatsapp || site.scripts?.whatsapp_button?.link;
    if (!waLink) return '';
    return `
<a href="${waLink}" target="_blank" class="whatsapp-float" aria-label="WhatsApp">
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.174.198-.297.297-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.078 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
</a>
<style>
.whatsapp-float {
  position: fixed; right: 20px; bottom: 20px; width:60px; height:60px;
  background-color:#25D366; color:#FFF; border-radius:50px; text-align:center;
  font-size:30px; box-shadow: 2px 2px 3px #999; z-index:100;
  display:flex; align-items:center; justify-content:center;
}
</style>
`;
}

const renderEditButtons = (site: SiteConfig): string => {
    const editBtnLabel = site.scripts?.edit_mode?.button?.label;
    const saveBtnLabel = site.scripts?.edit_mode?.button?.save_label;
    return `
<button id="toggleEditBtn" class="edit-mode-btn" onclick="toggleEdit()" title="Ativa/Desativa modo de edição">${editBtnLabel || 'Modo Edição'}</button>
<button id="saveEditBtn" class="edit-save-btn" onclick="saveEdits()" title="Salvar alterações locais">${saveBtnLabel || 'Salvar'}</button>
<style>
.edit-mode-btn{position:fixed;bottom:90px;right:20px;z-index:9999;border-radius:50px;padding:10px 16px; background-color: #ffc107; color: black; border: none; font-weight: bold;}
.edit-save-btn{position:fixed;bottom:30px;right:20px;z-index:9999;border-radius:50px;padding:10px 16px; background-color: #198754; color: white; border: none; font-weight: bold;}
</style>`;
}

const buildHero = (site: SiteConfig): string => {
    const page = site.pages?.['Home'] || {};
    const hero = page.hero || site.layout?.hero_section || {};
    const titles = hero.headline_variations || ['Bem-vindo'];
    const ctas = hero.cta_buttons || [hero.cta || 'Fale Conosco'];
    const subtext = hero.subtext || '';
    return `
<section class="hero-section bg-dark text-white text-center py-5">
  <div class="container py-5">
    <h1 class="display-4 fw-bold">${titles[0]}</h1>
    <p class="lead">${subtext}</p>
    ${ctas.map((c: string) => `<a class="btn btn-primary btn-lg mx-2" href="#">${c}</a>`).join('')}
  </div>
</section>`;
}

const buildCards = (cards: any[]): string => {
    if (!cards || cards.length === 0) return '';
    const html = cards.map((c: any) => `
    <div class="col-md-4 mb-4">
      <div class="card h-100 shadow-sm text-center">
        <div class="card-body">
          <h5 class="card-title">${c.title}</h5>
          <p class="card-text">${c.description}</p>
        </div>
      </div>
    </div>`).join('\n');
    return `<section class="py-5"><div class="container"><div class="row">${html}</div></div></section>`;
}

const generateCss = (site: SiteConfig): string => {
    return `:root{
  --bs-primary: ${safe(site.cores?.primary, '#007BFF')};
  --bs-secondary: ${safe(site.cores?.secondary, '#0056b3')};
  --bs-body-bg: ${safe(site.cores?.background, '#FFFFFF')};
  --bs-body-color: ${safe(site.cores?.text, '#333333')};
}
body{font-family:'Open Sans',sans-serif;background:var(--bs-body-bg);color:var(--bs-body-color);}
h1,h2,h3,h4,h5,h6,.navbar-brand{font-family:'Poppins',sans-serif;}
.hero-section { background: var(--bs-dark); }
.btn-primary { background-color: var(--bs-primary); border-color: var(--bs-primary); }
.btn-primary:hover { background-color: var(--bs-secondary); border-color: var(--bs-secondary); }
footer { background-color: #f8f9fa !important; }
`;
}

// Main generation function
export const generateSiteFiles = (config: string): { filename: string; content: string }[] => {
    let site: SiteConfig;
    try {
        site = JSON.parse(config);
    } catch (e) {
        throw new Error('JSON de configuração inválido.');
    }

    const files: { filename: string; content: string }[] = [];
    
    const cssContent = generateCss(site);
    files.push({ filename: 'style.css', content: cssContent });

    const sitemap = site.sitemap || ['Home'];
    sitemap.forEach(pageName => {
        const filename = toFilename(pageName);
        let body = '';
        const page = site.pages?.[pageName] || {};

        if (pageName.toLowerCase() === 'home') {
            body += buildHero(site);
            body += buildCards(page.cards || site.services || []);
            if(page.cta) {
                 body += `<section class="py-5 bg-light text-center"><div class="container"><a class="btn btn-lg btn-primary" href="${page.cta.link||'#'}">${page.cta.text}</a></div></section>`;
            }
        } else if (pageName.toLowerCase() === 'sobre') {
            const text = page.text || site.description || '';
            const imgDesc = page.image_description || '';
            body += `<section class="py-5"><div class="container"><div class="row align-items-center"><div class="col-md-6"><h2>${page.title || 'Sobre Nós'}</h2><p>${text}</p></div><div class="col-md-6"><div style="height: 300px; background: #eee;" class="d-flex align-items-center justify-content-center text-muted">${imgDesc}</div></div></div></div></section>`;
        } else if (pageName.toLowerCase() === 'serviços') {
            body += `<section class="py-5"><div class="container"><h2>${page.title || 'Serviços'}</h2>${buildCards(page.cards || site.services || [])}</div></section>`;
        } else if (pageName.toLowerCase() === 'contato') {
            const address = page.address || site.address || '';
            const phone = page.phone || site.phone || '';
            const email = page.email || site.email || '';
            body += `<section class="py-5"><div class="container"><h2>${page.title || 'Contato'}</h2><div class="row"><div class="col-md-6"><p><strong>Endereço:</strong> ${address}</p><p><strong>Telefone:</strong> ${phone}</p><p><strong>Email:</strong> ${email}</p></div><div class="col-md-6"><form><div class="mb-3"><label class="form-label">Nome</label><input class="form-control"/></div><div class="mb-3"><label class="form-label">E-mail</label><input class="form-control"/></div><div class="mb-3"><label class="form-label">Mensagem</label><textarea class="form-control" rows="5"></textarea></div><button type="button" class="btn btn-primary">Enviar</button></form></div></div></div></section>`;
        } else {
            body += `<section class="py-5"><div class="container"><h2>${page.title || pageName}</h2><p>${page.text || ''}</p></div></section>`;
        }
        
        const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${safe(site.company_name)} - ${pageName}</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<style>${cssContent}</style>
<meta name="description" content="${safe(site.seo?.meta_description,'')}" />
</head>
<body class="d-flex flex-column min-vh-100">
${renderNavbar(site)}
<main class="site-main flex-grow-1">
  ${body}
</main>
${renderFooter(site)}
${renderWhatsAppButton(site)}
${renderEditButtons(site)}
<script>
  function toggleEdit(){
    const active = !document.body.isContentEditable;
    document.body.contentEditable = active;
    alert(active ? 'Modo de edição ativado.' : 'Modo de edição desativado.');
  }
  function saveEdits(){
    try {
      localStorage.setItem(location.pathname, document.querySelector('.site-main').innerHTML);
      alert('Alterações salvas localmente!');
    } catch(e){
      alert('Erro ao salvar: ' + e.message);
    }
  }
  window.addEventListener('load', () => {
    try {
      const saved = localStorage.getItem(location.pathname);
      if (saved) {
          const main = document.querySelector('.site-main');
          if (main) main.innerHTML = saved;
      }
    } catch(e) {
        console.error("Error loading saved content:", e);
        localStorage.removeItem(location.pathname);
    }
  });
</script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`;
        files.push({ filename, content: html });
    });

    return files;
}
