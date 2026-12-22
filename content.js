/* ============================================================
   CONTEÚDO DA APRESENTAÇÃO — edite só este arquivo.
   ============================================================ */

window.STOX_CONTENT = {
  /* ----------------------------------------------------------
     VÍDEOS (página 3): aparecem um do lado do outro.
     Para cada vídeo, preencha:
       file      → arquivo em /assets (ex.: 'assets/video-01.mp4')
       youtubeId → só o ID (ex.: youtube.com/shorts/AbC123xyz → 'AbC123xyz')
     Com os dois preenchidos: publicado na internet, toca pelo YouTube;
     aberto direto do computador, toca o arquivo (o YouTube bloqueia
     o player quando a página é aberta como arquivo).
     Opcionais:
       cover → imagem de capa (ex.: 'assets/video-01.webp')
       title → texto embaixo do vídeo
     "slots" = quantos espaços aparecem; o que faltar fica reservado.
     ---------------------------------------------------------- */
  videos: {
    slots: 8,
    items: [
      { youtubeId: 'u5IEfTEpyxY', file: 'assets/SHO1512-01.mp4', cover: '', title: '' },
      { youtubeId: '5VgH0Iy0TwM', file: 'assets/FAS1512-01-EN.mp4', cover: '', title: '' },
      { youtubeId: 'RqgLLWj6yGo', file: 'assets/FAS1512-03-EN.mp4', cover: '', title: '' },
      { youtubeId: 'rqWFehkHT8E', file: 'assets/FAS1512-06.mp4', cover: '', title: '' },
      { youtubeId: 'yGLrOaKDLoM', file: 'assets/SHO1512-04.mp4', cover: '', title: '' },
      { youtubeId: 'vgLl9vtHmmE', file: 'assets/Shopqila_Df0LvFahRJh.mp4', cover: '', title: '' },
      { youtubeId: '-N4e0O1AfPI', file: 'assets/Shopqila_Df1_UtxNK7Z.mp4', cover: '', title: '' },
      { youtubeId: '8kr-GzwfrQM', file: 'assets/Shopqila_Dfr-36Igvid.mp4', cover: '', title: '' },
    ],
  },

  /* ----------------------------------------------------------
     EDIÇÃO DE VÍDEO (página 2): um card por categoria; o clique abre o pop-up.
     Os arquivos ficam na pasta original "Projetos 2026/MOHZ":
     se ela for movida ou renomeada, corrija os caminhos aqui.
       foco → parte da capa que aparece no card
       lado: true → vídeos lado a lado no pop-up (bom para os em pé)
       sem "lado" → lista à esquerda e um vídeo grande por vez
     O pop-up do telão ("festa") tem textos próprios, em festa.js.
     ---------------------------------------------------------- */
  mohz: {
    categorias: [
      {
        deck: 'tv', titulo: 'Vídeo TV', nota: '3 vídeos', capa: 'assets/mohz/tv-capa.webp',
        videos: [
          { youtubeId: 'X-HenkcD2_A', file: '../../Projetos 2026/MOHZ/Vídeo TV/Roteiro 1 - O que o banco não te oferece/Roteiro1-FINAL-4K.mp4', cover: 'assets/mohz/tv-01.webp', label: 'O que o banco não te oferece', ratio: '16 / 9' },
          { youtubeId: 'Owh33kHlwGk', file: '../../Projetos 2026/MOHZ/Vídeo TV/Roteiro 2 - Descorrelação através do dólar/Roteiro2-FINAL-4K.mp4', cover: 'assets/mohz/tv-02.webp', label: 'Descorrelação através do dólar', ratio: '16 / 9' },
          { youtubeId: '67UuDGk2V-M', file: '../../Projetos 2026/MOHZ/Vídeo TV/Roteiro 3 - Diversificação de patrimônio/Roteiro3-4K.mp4', cover: 'assets/mohz/tv-03.webp', label: 'Diversificação de patrimônio', ratio: '16 / 9' },
        ],
      },
      {
        deck: 'reels', titulo: 'Reels', nota: '3 vídeos', capa: 'assets/mohz/reels-01.webp', foco: '50% 67%', lado: true,
        videos: [
          { youtubeId: 'etoobytApsc', file: '../../Projetos 2026/MOHZ/Vídeos/POST 01/reels-tabela-periodica.mp4', cover: 'assets/mohz/reels-01.webp', label: 'Tabela periódica', ratio: '9 / 16' },
          { youtubeId: 'Ren6Jq7tvXc', file: '../../Projetos 2026/MOHZ/Vídeos/POST FGC/reels-fgc-garantia-FINAL.mp4', cover: 'assets/mohz/reels-fgc.webp', label: 'O que o FGC cobre', ratio: '9 / 16' },
          { youtubeId: 'S2suS9m6DtE', file: '../../Projetos 2026/MOHZ/Vídeos/POST 09/reels-post09-anuncio-padrao-FINAL.mp4', cover: 'assets/mohz/reels-09.webp', label: 'Crédito consignado', ratio: '9 / 16' },
        ],
      },
      { deck: 'festa', titulo: 'Telão de evento', nota: 'Festa da empresa', capa: 'assets/festa/telao.webp' },
    ],
  },

  /* ----------------------------------------------------------
     REFERÊNCIAS: marcas que já fazem esse tipo de conteúdo
     e têm muitas visualizações. Para cada uma, preencha:
       image  → print do post/Reels (coloque em /assets)
       brand  → nome da marca
       handle → @ do perfil
       views  → ex.: '2,4 mi de visualizações' (aparece como texto
                embaixo do card; para traduzir, é só trocar aqui)
     brand e handle são opcionais: se ficarem vazios, o card mostra
     só as visualizações.
     Enquanto faltar, aparece um espaço reservado ("slots").
     ---------------------------------------------------------- */
  references: {
    slots: 6,
    items: [
      { image: 'assets/ref-01.webp', brand: '', handle: '', views: '204 mil visualizações' },
      { image: 'assets/ref-02.webp', brand: '', handle: '', views: '3,2 mi de visualizações' },
      { image: 'assets/ref-07.webp', brand: '', handle: '', views: '2,8 mi de visualizações' },
      { image: 'assets/ref-09.webp', brand: '', handle: '', views: '91 mil curtidas e 2.444 comentários' },
      { image: 'assets/ref-05.webp', brand: '', handle: '', views: '748 mil visualizações' },
      { image: 'assets/ref-08.webp', brand: '', handle: '', views: '1,3 mi de visualizações' },
    ],
  },
};
