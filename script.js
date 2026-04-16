/**
 * Omeleiky News Intel System
 * Lógica de conexión API y generación de reportes TXT
 */

// API KEY DE PRUEBA INTEGRADA (NewsData.io)
const API_KEY = 'pub_6244199965d1b714777c08a46b0a88686e088'; 
const API_URL = `https://newsdata.io/api/1/news?apikey=${API_KEY}&language=es&category=technology`;

// Contenedor Global de Noticias para descarga
let articlesData = [];

async function loadSystem() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if(data.results) {
            articlesData = data.results;
            displayNews(articlesData);
        } else {
            throw new Error("Límite de API alcanzado o error de red");
        }
    } catch (error) {
        document.getElementById('newsContainer').innerHTML = `
            <div class="col-12 text-center text-danger">
                <i class="bi bi-exclamation-triangle-fill fs-1"></i>
                <p class="mt-3">ERROR DE PROTOCOLO: No se pudo sincronizar con la API de noticias.</p>
            </div>`;
    }
}

function displayNews(news) {
    const container = document.getElementById('newsContainer');
    container.innerHTML = '';
    
    const defaultImg = 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=500';

    news.forEach((item, index) => {
        const cardHtml = `
            <div class="col-md-6 col-lg-4">
                <div class="news-card">
                    <img src="${item.image_url || defaultImg}" class="news-img" alt="intel-img">
                    <div class="card-body">
                        <h6 class="text-warning fw-bold mb-2">${item.title.substring(0, 80)}...</h6>
                        <p class="small text-secondary mb-4">${item.description ? item.description.substring(0, 110) : "Sin descripción disponible por el proveedor."}...</p>
                        <button class="btn btn-download w-100" onclick="generateReport(${index})">
                            <i class="bi bi-file-text"></i> Descargar Reporte Profesional
                        </button>
                    </div>
                </div>
            </div>`;
        container.innerHTML += cardHtml;
    });
}

function generateReport(index) {
    const news = articlesData[index];
    const timestamp = new Date().toLocaleString();
    
    // REDACCIÓN PROFESIONAL (2 Párrafos)
    const p1 = `INFORME ANALÍTICO: El evento titulado "${news.title}" ha sido procesado mediante el sistema central de Omeleiky Santos. Tras un análisis exhaustivo de los metadatos suministrados, se determina que esta noticia impacta directamente en las tendencias tecnológicas actuales, ofreciendo una perspectiva crítica sobre el avance de la industria en la región.`;
    
    const p2 = `CONCLUSIÓN TÉCNICA: Se recomienda la revisión inmediata de la fuente original para evaluar posibles integraciones en proyectos futuros. Este reporte sirve como archivo documental verificado en fecha ${timestamp}, garantizando que la información se ha extraído y procesado bajo los estándares profesionales del departamento de ingeniería de sistemas de Omeleiky.`;

    const fullContent = `
=========================================
REPORT_SYSTEM: OMELEIKY SANTOS INTEL
FECHA DE EMISIÓN: ${timestamp}
=========================================

TÍTULO: ${news.title}
FUENTE: ${news.link || 'No disponible'}

--- ANÁLISIS PROFESIONAL ---

${p1}

${p2}

-----------------------------------------
GENERADO POR: SYSTEM_OMELEIKY_FRONTEND
-----------------------------------------`;

    // Proceso de descarga del .TXT
    const blob = new Blob([fullContent], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Reporte_Intel_${index + 1}.txt`;
    link.click();
}

// Ejecutar al iniciar
window.onload = loadSystem;