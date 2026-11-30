export const seeds={
  "tiger": {
    "title": "Tiger I — o legado de Tiger 131",
    "story": "O exemplar Tiger 131 foi capturado na Tunísia em abril de 1943. Preservado na Grã-Bretanha, tornou-se um importante objeto de pesquisa e conservação. Seu retorno à condição de funcionamento foi concluído em 2004. A identidade de sua tripulação original permanece desconhecida.",
    "people": [
      {
        "name": "Tripulação original do Tiger 131",
        "relation": "Identidades não confirmadas",
        "bio": "O museu ressalta que não foi possível reconstruir o testemunho dos ocupantes originais.",
        "url": "https://tankmuseum.org/article/part-vii-battle-damage"
      }
    ],
    "timeline": [
      {
        "date": "1943",
        "event": "Captura na Tunísia"
      },
      {
        "date": "1951",
        "event": "Entrada na coleção do museu"
      },
      {
        "date": "2004",
        "event": "Conclusão do projeto de restauração"
      }
    ],
    "sources": [
      {
        "title": "Ficha do Tiger I",
        "url": "https://tankmuseum.org/tank-nuts/tank-collection/tiger-i"
      },
      {
        "title": "História da captura",
        "url": "https://tankmuseum.org/article/capture_of_tiger_131"
      },
      {
        "title": "Preservação e restauração",
        "url": "https://tankmuseum.org/article/the-enduring-appeal-of-tiger-131"
      }
    ],
    "archive": [
      {
        "title": "Fotografias e história do exemplar",
        "url": "https://tankmuseum.org/tank-nuts/tank-collection/tiger-i"
      }
    ]
  },
  "sherman": {
    "title": "M4 Sherman — as pessoas por trás da máquina",
    "story": "O Sherman foi uma família de veículos médios norte-americanos utilizada por diferentes forças aliadas. As histórias orais permitem compreender a experiência dos tripulantes, sem reduzir a história do veículo às suas características técnicas.",
    "people": [
      {
        "name": "Ed Tunnicliff",
        "relation": "Veterano que serviu em um Sherman",
        "bio": "Seu depoimento integra o acervo de história oral do National WWII Museum e descreve treinamento e experiências de guerra.",
        "url": "https://www.ww2online.org/view/ed-tunnicliff"
      },
      {
        "name": "Leroy Redmond",
        "relation": "Motorista de Sherman",
        "bio": "Serviu na 14ª Divisão Blindada dos EUA e participou da libertação do campo de prisioneiros Stalag VII-A.",
        "url": "https://www.ww2online.org/view/leroy-redmond"
      }
    ],
    "timeline": [
      {
        "date": "1939–1945",
        "event": "Contexto histórico: Segunda Guerra Mundial"
      },
      {
        "date": "1944",
        "event": "Registros fotográficos de tripulações Sherman na Europa Ocidental"
      }
    ],
    "sources": [
      {
        "title": "Coleção M4 Sherman",
        "url": "https://tankmuseum.org/tank-nuts/tank-collection/m4-sherman"
      },
      {
        "title": "Sherman: mitos e realidade",
        "url": "https://tankmuseum.org/article/the-sherman-myths-or-reality"
      }
    ],
    "archive": [
      {
        "title": "Sherman e sua tripulação, 1944 — National Army Museum",
        "url": "https://collection.nam.ac.uk/detail.php?acc=1975-03-63-20-151"
      },
      {
        "title": "Tripulação durante o inverno de 1944",
        "url": "https://collection.nam.ac.uk/detail.php?acc=1975-03-63-21-61"
      }
    ]
  },
  "t34": {
    "title": "T-34 — memória industrial e humana",
    "story": "Família de veículos soviéticos da Segunda Guerra Mundial. Esta ficha inicia uma pesquisa sobre produção, trabalhadores, tripulações e preservação. Biografias individuais aguardam documentação específica.",
    "people": [],
    "timeline": [
      {
        "date": "1939–1945",
        "event": "Contexto histórico da Segunda Guerra Mundial"
      }
    ],
    "sources": [
      {
        "title": "The Tank Museum — acervo e pesquisa",
        "url": "https://tankmuseum.org/"
      }
    ],
    "archive": []
  }
};
export const blank=()=>({title:'',story:'',people:[],timeline:[],sources:[],archive:[],photos:[],diary:[]});
export function safeUrl(s){try{return new URL(s).protocol==='https:'}catch{return false}}
export function validRecord(r){return !!r&&typeof r.title==='string'&&typeof r.story==='string'&&['people','timeline','sources','archive','photos','diary'].every(k=>Array.isArray(r[k])&&r[k].length<=100&&r[k].every(x=>x&&typeof x==='object'&&Object.values(x).every(v=>typeof v==='string'&&v.length<=1500000)&&(!x.url||safeUrl(x.url))))}
export function getRecord(v){const initial={...blank(),...(seeds[v.id]||{})};return structuredClone(validRecord(v.heritage)?v.heritage:initial)}
