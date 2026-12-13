(() => {
  "use strict";

  const LANGS = ["pt", "en", "es"];
  const STORAGE_KEY = "mabesi-lang";
  const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };

  /* Dicionário de textos da landing. A chave é sempre o texto em português. */
  const TEXT = {
    "Pular para o conteúdo": { en: "Skip to content", es: "Saltar al contenido" },
    "Visão geral": { en: "Overview", es: "Visión general" },
    "Ferramentas": { en: "Tools", es: "Herramientas" },
    "Privacidade": { en: "Privacy", es: "Privacidad" },
    "Galeria": { en: "Gallery", es: "Galería" },
    "Temas": { en: "Themes", es: "Temas" },
    "Status": { en: "Status", es: "Estado" },
    "Apoiar": { en: "Support", es: "Apoyar" },
    "Calculadora inteligente para o dia a dia": {
      en: "Smart calculator for everyday life",
      es: "Calculadora inteligente para el día a día",
    },
    "Cálculos do dia a dia.": { en: "Everyday math.", es: "Cálculos del día a día." },
    "Sem complicação.": { en: "Without the hassle.", es: "Sin complicaciones." },
    "Slycalc reúne calculadora, descontos, comparação de preços, divisão de contas, parcelas e conversores em um app offline-first. Feito para resolver, não para impressionar.": {
      en: "Slycalc brings together a calculator, discounts, price comparison, bill splitting, installments, and converters in an offline-first app. Built to solve, not to impress.",
      es: "Slycalc reúne calculadora, descuentos, comparación de precios, división de cuentas, cuotas y conversores en una app offline-first. Hecha para resolver, no para impresionar.",
    },
    "12 ferramentas": { en: "12 tools", es: "12 herramientas" },
    "4 temas": { en: "4 themes", es: "4 temas" },
    "Offline-first": { en: "Offline-first", es: "Offline-first" },
    "Sem conta": { en: "No account", es: "Sin cuenta" },
    "Conhecer as ferramentas": { en: "Explore the tools", es: "Conocer las herramientas" },
    "Política de privacidade": { en: "Privacy policy", es: "Política de privacidad" },
    "Código no GitHub": { en: "Code on GitHub", es: "Código en GitHub" },
    "Em breve na Google Play": {
      en: "Coming soon to Google Play",
      es: "Próximamente en Google Play",
    },
    "v1.0.0 · Android · 4 temas · Google Play em breve": {
      en: "v1.0.0 · Android · 4 themes · Google Play coming soon",
      es: "v1.0.0 · Android · 4 temas · Google Play próximamente",
    },
    "offline-first": { en: "offline-first", es: "offline-first" },
    "ferramentas numéricas": { en: "numeric tools", es: "herramientas numéricas" },
    "contas ou backend": { en: "accounts or backend", es: "cuentas o backend" },
    "cálculo local": { en: "local calculation", es: "cálculo local" },
    "idiomas: PT, EN, ES": { en: "languages: PT, EN, ES", es: "idiomas: PT, EN, ES" },
    "As contas que você mais faz.": {
      en: "The math you do most.",
      es: "Las cuentas que más haces.",
    },
    "Quatro ferramentas concentram o dia a dia. As outras oito ficam a dois toques — sem catálogo inflado e sem esconder o que importa.": {
      en: "Four tools cover everyday needs. The other eight are two taps away — no bloated catalog and no hiding what matters.",
      es: "Cuatro herramientas concentran el día a día. Las otras ocho están a dos toques — sin catálogo inflado y sin esconder lo que importa.",
    },
    "Calculadora": { en: "Calculator", es: "Calculadora" },
    "Expressão editável, porcentagem, parênteses, raiz, potência, memória e “ver etapas”.": {
      en: "Editable expression, percentages, parentheses, roots, powers, memory, and “show steps”.",
      es: "Expresión editable, porcentaje, paréntesis, raíz, potencia, memoria y «ver pasos».",
    },
    "no dia a dia": { en: "everyday", es: "día a día" },
    "Descontos": { en: "Discounts", es: "Descuentos" },
    "Desconto, acréscimo, variação, X% de Y e descontos sucessivos.": {
      en: "Discount, increase, change, X% of Y, and successive discounts.",
      es: "Descuento, aumento, variación, X% de Y y descuentos sucesivos.",
    },
    "Comparador": { en: "Compare", es: "Comparar" },
    "Preço por kg, litro, unidade, metro e m²; vencedor e economia.": {
      en: "Price per kg, liter, unit, meter, and m²; winner and savings.",
      es: "Precio por kg, litro, unidad, metro y m²; ganador y ahorro.",
    },
    "Rachar conta": { en: "Split bill", es: "Dividir cuenta" },
    "Pessoas, couvert, gorjeta e partes diferentes, com rateio claro.": {
      en: "People, cover charge, tip, and different shares, with a clear split.",
      es: "Personas, couvert, propina y partes distintas, con reparto claro.",
    },
    "Parcelas": { en: "Installments", es: "Cuotas" },
    "Sem juros e Tabela Price, com tabela de amortização.": {
      en: "No interest and Price table, with an amortization schedule.",
      es: "Sin intereses y Tabla Price, con tabla de amortización.",
    },
    "Conversores": { en: "Converters", es: "Conversores" },
    "Comprimento, massa, volume, área, temperatura, velocidade, tempo, culinária e moedas.": {
      en: "Length, mass, volume, area, temperature, speed, time, cooking, and currencies.",
      es: "Longitud, masa, volumen, área, temperatura, velocidad, tiempo, cocina y monedas.",
    },
    "Gasolina, álcool, diesel e flex, com preço médio ponderado no flex.": {
      en: "Gasoline, ethanol, diesel, and flex, with a weighted average price for flex.",
      es: "Gasolina, alcohol, diésel y flex, con precio medio ponderado en flex.",
    },
    "Regra de 3": { en: "Rule of 3", es: "Regla de 3" },
    "Direta e inversa, em grade 2×2 com setas cruzadas.": {
      en: "Direct and inverse, in a 2×2 grid with crossed arrows.",
      es: "Directa e inversa, en una cuadrícula 2×2 con flechas cruzadas.",
    },
    "Orçamento": { en: "Budget", es: "Presupuesto" },
    "Receitas, despesas categorizadas, teto e comprometimento.": {
      en: "Income, categorized expenses, cap, and commitment.",
      es: "Ingresos, gastos categorizados, tope y compromiso.",
    },
    "Margem": { en: "Margin", es: "Margen" },
    "Custo/preço, custo/margem e preço/margem.": {
      en: "Cost/price, cost/margin, and price/margin.",
      es: "Costo/precio, costo/margen y precio/margen.",
    },
    "Datas": { en: "Dates", es: "Fechas" },
    "Diferença, soma e subtração de períodos, e idade.": {
      en: "Difference, adding and subtracting periods, and age.",
      es: "Diferencia, suma y resta de períodos, y edad.",
    },
    "Áreas": { en: "Areas", es: "Áreas" },
    "Retângulo, círculo e triângulo, com vãos, tinta e piso.": {
      en: "Rectangle, circle, and triangle, with openings, paint, and flooring.",
      es: "Rectángulo, círculo y triángulo, con huecos, pintura y piso.",
    },
    "Sem anúncios, pop-ups ou modais durante um cálculo. Nenhuma ferramenta fica a mais de dois toques da Home.": {
      en: "No ads, pop-ups, or modals during a calculation. No tool is more than two taps from Home.",
      es: "Sin anuncios, pop-ups ni modales durante un cálculo. Ninguna herramienta está a más de dos toques del Inicio.",
    },
    "Inteligência sem nuvem.": {
      en: "Intelligence without the cloud.",
      es: "Inteligencia sin nube.",
    },
    "O Slycalc calcula no aparelho. Sem conta, sem backend próprio e sem IA externa. Você escolhe quando algo sai do dispositivo.": {
      en: "Slycalc calculates on the device. No account, no proprietary backend, and no external AI. You choose when something leaves the device.",
      es: "Slycalc calcula en el dispositivo. Sin cuenta, sin backend propio y sin IA externa. Tú eliges cuándo sale algo del dispositivo.",
    },
    "Cálculo, histórico e todas as ferramentas funcionam sem internet.": {
      en: "Calculation, history, and every tool work without internet.",
      es: "El cálculo, el historial y todas las herramientas funcionan sin internet.",
    },
    "Local-first": { en: "Local-first", es: "Local-first" },
    "Histórico em SQLite e preferências no aparelho. Nada de servidor próprio.": {
      en: "History in SQLite and preferences on the device. No proprietary server.",
      es: "Historial en SQLite y preferencias en el dispositivo. Nada de servidor propio.",
    },
    "Sem login, sem backend e sem telemetria de uso ou de resultados.": {
      en: "No login, no backend, and no usage or result telemetry.",
      es: "Sin inicio de sesión, sin backend y sin telemetría de uso ni de resultados.",
    },
    "Precisão decimal": { en: "Decimal precision", es: "Precisión decimal" },
    "Decimal.js e parser próprio. Sem eval e sem ponto flutuante solto.": {
      en: "Decimal.js and a custom parser. No eval and no loose floating point.",
      es: "Decimal.js y un parser propio. Sin eval y sin punto flotante suelto.",
    },
    "O que fica no aparelho": {
      en: "What stays on the device",
      es: "Lo que queda en el dispositivo",
    },
    "Histórico, favoritos e últimos cálculos": {
      en: "History, favorites, and recent calculations",
      es: "Historial, favoritos y últimos cálculos",
    },
    "Tema, idioma e moeda preferida": {
      en: "Theme, language, and preferred currency",
      es: "Tema, idioma y moneda preferida",
    },
    "Cache de câmbio por 12 h, com fonte e data": {
      en: "12-hour exchange cache with source and date",
      es: "Caché de cambio por 12 h, con fuente y fecha",
    },
    "Estatísticas locais de uso das ferramentas": {
      en: "Local tool usage statistics",
      es: "Estadísticas locales de uso de las herramientas",
    },
    "Câmbio online só quando você toca em": {
      en: "Online exchange only when you tap",
      es: "Cambio online solo cuando tocas",
    },
    "Buscar cotação": { en: "Check rate", es: "Buscar cotización" },
    ". Anúncio recompensado só na tela de doação, quando ativo — nunca durante um cálculo.": {
      en: ". Rewarded ad only on the donation screen, when enabled — never during a calculation.",
      es: ". Anuncio recompensado solo en la pantalla de donación, cuando está activo — nunca durante un cálculo.",
    },
    "Ler a política completa": {
      en: "Read the full policy",
      es: "Leer la política completa",
    },
    "Uma interface esculpida.": {
      en: "A sculpted interface.",
      es: "Una interfaz esculpida.",
    },
    "O tema Xen combina obsidiana, âmbar e realces neon; Modern, Ember e Orchid aparecem na seção Temas. As capturas abaixo são do app real, não de mockups.": {
      en: "The Xen theme combines obsidian, amber, and neon highlights; Modern, Ember, and Orchid appear in the Themes section. The shots below are from the real app, not mockups.",
      es: "El tema Xen combina obsidiana, ámbar y acentos neón; Modern, Ember y Orchid aparecen en la sección Temas. Las capturas son de la app real, no de mockups.",
    },
    "Home": { en: "Home", es: "Inicio" },
    "Visor, atalhos e últimos cálculos": {
      en: "Display, shortcuts, and recent calculations",
      es: "Visor, atajos y últimos cálculos",
    },
    "Expressão editável e memória": {
      en: "Editable expression and memory",
      es: "Expresión editable y memoria",
    },
    "Desconto, acréscimo e sucessivos": {
      en: "Discount, increase, and successive",
      es: "Descuento, aumento y sucesivos",
    },
    "Comparar": { en: "Compare", es: "Comparar" },
    "Preço por kg, L ou unidade": {
      en: "Price per kg, L, or unit",
      es: "Precio por kg, L o unidad",
    },
    "Pessoas, couvert e gorjeta": {
      en: "People, cover charge, and tip",
      es: "Personas, couvert y propina",
    },
    "Sem juros e Tabela Price": {
      en: "No interest and Price table",
      es: "Sin intereses y Tabla Price",
    },
    "Conversor": { en: "Converter", es: "Conversor" },
    "Unidades e moedas": { en: "Units and currencies", es: "Unidades y monedas" },
    "Gasolina, álcool e flex": {
      en: "Gasoline, ethanol, and flex",
      es: "Gasolina, alcohol y flex",
    },
    "Quatro personalidades. Dois modos.": {
      en: "Four personalities. Two modes.",
      es: "Cuatro personalidades. Dos modos.",
    },
    "Xen, Modern, Ember e Orchid mudam paleta, relevo e atmosfera sem tocar na lógica. Alterne o tema e o modo para ver a Home real em cada combinação — sem mockup.": {
      en: "Xen, Modern, Ember, and Orchid change palette, relief, and atmosphere without touching the logic. Switch theme and mode to see the real Home in every combination — no mockups.",
      es: "Xen, Modern, Ember y Orchid cambian paleta, relieve y atmósfera sin tocar la lógica. Cambia el tema y el modo para ver el Inicio real en cada combinación — sin mockups.",
    },
    "Tema": { en: "Theme", es: "Tema" },
    "Obsidiana e âmbar": { en: "Obsidian and amber", es: "Obsidiana y ámbar" },
    "Grafite e verde": { en: "Graphite and green", es: "Grafito y verde" },
    "Brasa e cobre": { en: "Ember and copper", es: "Brasa y cobre" },
    "Ametista e magenta": { en: "Amethyst and magenta", es: "Amatista y magenta" },
    "Modo": { en: "Mode", es: "Modo" },
    "Escuro": { en: "Dark", es: "Oscuro" },
    "Claro": { en: "Light", es: "Claro" },
    "Cada tema também segue o modo do sistema no app. Aqui, a escolha é manual para você comparar as oito combinações.": {
      en: "Each theme also follows the system mode in the app. Here, the choice is manual so you can compare all eight combinations.",
      es: "Cada tema también sigue el modo del sistema en la app. Aquí la elección es manual para comparar las ocho combinaciones.",
    },
    "Pronto para o dia a dia. Versão 1.0 fechada.": {
      en: "Ready for everyday use. Version 1.0 complete.",
      es: "Listo para el día a día. Versión 1.0 cerrada.",
    },
    "O Slycalc 1.0 está completo: quatro temas, doze ferramentas e dados que ficam no aparelho. O que falta é só a publicação na Google Play.": {
      en: "Slycalc 1.0 is complete: four themes, twelve tools, and data that stays on the device. Only the Google Play release remains.",
      es: "Slycalc 1.0 está completo: cuatro temas, doce herramientas y datos que quedan en el dispositivo. Solo falta la publicación en Google Play.",
    },
    "Agora": { en: "Now", es: "Ahora" },
    "Quatro temas com modo claro/escuro, 12 ferramentas, histórico com PDF/CSV e backup JSON.": {
      en: "Four themes with light/dark mode, 12 tools, history with PDF/CSV export, and JSON backup.",
      es: "Cuatro temas con modo claro/oscuro, 12 herramientas, historial con PDF/CSV y copia JSON.",
    },
    "Qualidade": { en: "Quality", es: "Calidad" },
    "Offline-first e AA": { en: "Offline-first and AA", es: "Offline-first y AA" },
    "Cálculo local sem conta ou backend, três idiomas e oito paletas auditadas em contraste.": {
      en: "Local calculation with no account or backend, three languages, and eight palettes audited for contrast.",
      es: "Cálculo local sin cuenta ni backend, tres idiomas y ocho paletas auditadas en contraste.",
    },
    "Publicação": { en: "Release", es: "Publicación" },
    "A assinatura de release e a ficha da loja ainda estão pendentes. O código já é público no": {
      en: "Release signing and the store listing are still pending. The code is already public on",
      es: "La firma de release y la ficha de la tienda aún están pendientes. El código ya es público en",
    },
    "Menos esforço. Mais precisão.": {
      en: "Less effort. More precision.",
      es: "Menos esfuerzo. Más precisión.",
    },
    "O dia a dia já tem contas suficientes.": {
      en: "Everyday life already has enough math.",
      es: "El día a día ya tiene suficientes cuentas.",
    },
    "Slycalc resolve as que importam — no aparelho, sem interrupções e sem transformar uma conta em projeto.": {
      en: "Slycalc handles the ones that matter — on the device, without interruptions, and without turning a calculation into a project.",
      es: "Slycalc resuelve las que importan — en el dispositivo, sin interrupciones y sin convertir una cuenta en un proyecto.",
    },
    "Ver no GitHub": { en: "View on GitHub", es: "Ver en GitHub" },
    "Apoiar o projeto": { en: "Support the project", es: "Apoyar el proyecto" },
    "Calculadora inteligente para o dia a dia.": {
      en: "Smart calculator for everyday life.",
      es: "Calculadora inteligente para el día a día.",
    },
    "Offline-first · sem conta · sem backend próprio · sem IA externa.": {
      en: "Offline-first · no account · no proprietary backend · no external AI.",
      es: "Offline-first · sin cuenta · sin backend propio · sin IA externa.",
    },
    "Apoiar o projeto ↗": { en: "Support the project ↗", es: "Apoyar el proyecto ↗" },
    "Contato": { en: "Contact", es: "Contacto" },
    "Projeto": { en: "Project", es: "Proyecto" },
    "4 temas · 2 modos": { en: "4 themes · 2 modes", es: "4 temas · 2 modos" },
    "GitHub do projeto ↗": { en: "Project on GitHub ↗", es: "GitHub del proyecto ↗" },
    "Repositório público · todos os direitos reservados": {
      en: "Public repository · all rights reserved",
      es: "Repositorio público · todos los derechos reservados",
    },
  };

  const ALT = {
    "Tela inicial do Slycalc com o visor, os oito atalhos hexagonais e os últimos cálculos": {
      en: "Slycalc home screen with the display, eight hexagonal shortcuts, and recent calculations",
      es: "Pantalla de inicio de Slycalc con el visor, ocho atajos hexagonales y los últimos cálculos",
    },
    "Home do Slycalc com visor, oito atalhos hexagonais e últimos cálculos": {
      en: "Slycalc Home with display, eight hexagonal shortcuts, and recent calculations",
      es: "Inicio de Slycalc con visor, ocho atajos hexagonales y últimos cálculos",
    },
    "Calculadora do Slycalc com expressão editável, memória e teclado": {
      en: "Slycalc calculator with editable expression, memory, and keypad",
      es: "Calculadora de Slycalc con expresión editable, memoria y teclado",
    },
    "Tela de descontos do Slycalc com valor, percentual e economia": {
      en: "Slycalc discounts screen with value, percentage, and savings",
      es: "Pantalla de descuentos de Slycalc con valor, porcentaje y ahorro",
    },
    "Comparador de preços do Slycalc com dois produtos e economia": {
      en: "Slycalc price comparison with two products and savings",
      es: "Comparador de precios de Slycalc con dos productos y ahorro",
    },
    "Tela de rachar conta do Slycalc com pessoas, couvert e gorjeta": {
      en: "Slycalc split bill screen with people, cover charge, and tip",
      es: "Pantalla de dividir cuenta de Slycalc con personas, couvert y propina",
    },
    "Tela de parcelas do Slycalc com Tabela Price e amortização": {
      en: "Slycalc installments screen with Price table and amortization",
      es: "Pantalla de cuotas de Slycalc con Tabla Price y amortización",
    },
    "Tela de conversores do Slycalc com unidades e moedas": {
      en: "Slycalc converters screen with units and currencies",
      es: "Pantalla de conversores de Slycalc con unidades y monedas",
    },
    "Tela de combustível do Slycalc com gasolina, álcool e flex": {
      en: "Slycalc fuel screen with gasoline, ethanol, and flex",
      es: "Pantalla de combustible de Slycalc con gasolina, alcohol y flex",
    },
  };

  const ARIA = {
    "Slycalc — início": { en: "Slycalc — home", es: "Slycalc — inicio" },
    "Seções da página": { en: "Page sections", es: "Secciones de la página" },
    "Destaques": { en: "Highlights", es: "Destacados" },
    "Números do Slycalc": { en: "Slycalc in numbers", es: "Slycalc en cifras" },
    "Fechar imagem ampliada": { en: "Close enlarged image", es: "Cerrar imagen ampliada" },
  };

  const META = {
    pt: {
      title: "Slycalc — calculadora inteligente para o dia a dia",
      description:
        "Slycalc reúne calculadora, descontos, comparador, divisão de contas, parcelas e conversores em um app offline-first com quatro temas. Sem conta, sem backend, sem IA externa.",
      locale: "pt_BR",
    },
    en: {
      title: "Slycalc — smart calculator for everyday life",
      description:
        "Slycalc brings together a calculator, discounts, price comparison, bill splitting, installments, and converters in an offline-first app with four themes. No account, no backend, no external AI.",
      locale: "en_US",
    },
    es: {
      title: "Slycalc — calculadora inteligente para el día a día",
      description:
        "Slycalc reúne calculadora, descuentos, comparación de precios, división de cuentas, cuotas y conversores en una app offline-first con cuatro temas. Sin cuenta, sin backend y sin IA externa.",
      locale: "es_ES",
    },
  };

  const KEYS = {
    pt: {
      "mode.dark": "Escuro",
      "mode.light": "Claro",
      "theme.xen.escuro": "Atalhos hexagonais, obsidiana e veios âmbar.",
      "theme.xen.claro": "Marfim mineral, âmbar escurecido e contraste alto.",
      "theme.modern.escuro": "Grafite profundo, verde e relevo sutil nos botões.",
      "theme.modern.claro": "Superfícies claras, verde contido e teclado com relevo.",
      "theme.ember.escuro": "Brasa, cobre e operadores quentes sobre grafite.",
      "theme.ember.claro": "Areia quente, terracota e contraste alto.",
      "theme.orchid.escuro": "Ametista, magenta e brilho violeta sobre fundo profundo.",
      "theme.orchid.claro": "Lilás, magenta e superfícies lavanda.",
      "theme.alt": "Home do Slycalc no tema {theme}, modo {mode}: {note}",
      "theme.openAria": "Ampliar a Home do tema {theme} no modo {mode}",
      "menu.open": "Abrir menu",
      "menu.close": "Fechar menu",
    },
    en: {
      "mode.dark": "Dark",
      "mode.light": "Light",
      "theme.xen.escuro": "Hexagonal shortcuts, obsidian, and amber veins.",
      "theme.xen.claro": "Mineral ivory, deepened amber, and high contrast.",
      "theme.modern.escuro": "Deep graphite, green, and subtle relief on the buttons.",
      "theme.modern.claro": "Light surfaces, restrained green, and a textured keypad.",
      "theme.ember.escuro": "Ember, copper, and warm operators on graphite.",
      "theme.ember.claro": "Warm sand, terracotta, and high contrast.",
      "theme.orchid.escuro": "Amethyst, magenta, and violet glow on a deep background.",
      "theme.orchid.claro": "Lilac, magenta, and lavender surfaces.",
      "theme.alt": "Slycalc Home in the {theme} theme, {mode} mode: {note}",
      "theme.openAria": "Enlarge the Slycalc Home in the {theme} theme, {mode} mode",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
    },
    es: {
      "mode.dark": "Oscuro",
      "mode.light": "Claro",
      "theme.xen.escuro": "Atajos hexagonales, obsidiana y vetas ámbar.",
      "theme.xen.claro": "Marfil mineral, ámbar oscurecido y alto contraste.",
      "theme.modern.escuro": "Grafito profundo, verde y relieve sutil en los botones.",
      "theme.modern.claro": "Superficies claras, verde contenido y teclado con relieve.",
      "theme.ember.escuro": "Brasa, cobre y operadores cálidos sobre grafito.",
      "theme.ember.claro": "Arena cálida, terracota y alto contraste.",
      "theme.orchid.escuro": "Amatista, magenta y brillo violeta sobre fondo profundo.",
      "theme.orchid.claro": "Lila, magenta y superficies lavanda.",
      "theme.alt": "Inicio de Slycalc en el tema {theme}, modo {mode}: {note}",
      "theme.openAria": "Ampliar el Inicio de Slycalc en el tema {theme}, modo {mode}",
      "menu.open": "Abrir menú",
      "menu.close": "Cerrar menú",
    },
  };

  /* Textos que permanecem iguais nas três línguas. */
  const SKIP = new Set([
    "↗", "→", "◐", "☀", "×", ".", "PT · EN · ES",
    "12", "0", "3", "100%", "80/20",
    "01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11",
    "Xen", "Modern", "Ember", "Orchid",
    "v1.0.0 · Android", "Android · v1.0.0",
    "React Native + Expo", "GitHub ↗", "Slycalc", "© 2026 Plínio Mabesi",
    "base", "Gas",
  ]);

  let current = "pt";
  const listeners = [];
  const missing = new Set();

  function normalize(value) {
    if (!value) return null;
    const base = String(value).toLowerCase().split("-")[0];
    return LANGS.includes(base) ? base : null;
  }

  function readStored() {
    try {
      return normalize(localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      return null;
    }
  }

  function store(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* storage indisponível */
    }
  }

  function langFromUrl() {
    try {
      return normalize(new URLSearchParams(location.search).get("lang"));
    } catch (error) {
      return null;
    }
  }

  function updateUrl(lang) {
    try {
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (error) {
      /* History API indisponível */
    }
  }

  function clearUrlLang() {
    try {
      const url = new URL(location.href);
      if (!url.searchParams.has("lang")) return;
      url.searchParams.delete("lang");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (error) {
      /* History API indisponível */
    }
  }

  function t(key) {
    const dict = KEYS[current] || KEYS.pt;
    return dict[key] || KEYS.pt[key] || key;
  }

  function translateText() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest("script, style, [data-i18n-skip]")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach((node) => {
      if (!node._i18nKey) node._i18nKey = node.nodeValue.trim();
      const key = node._i18nKey;
      const entry = TEXT[key];

      if (!entry) {
        if (current !== "pt" && !SKIP.has(key)) missing.add(key);
        return;
      }

      const raw = node.nodeValue;
      const lead = (raw.match(/^\s*/) || [""])[0];
      const trail = (raw.match(/\s*$/) || [""])[0];
      node.nodeValue = lead + (current === "pt" ? key : entry[current]) + trail;
    });
  }

  function translateAttributes() {
    document.querySelectorAll("img[alt]").forEach((img) => {
      if (img.id === "theme-shot") return;
      if (!img._i18nAlt) img._i18nAlt = img.alt;
      const entry = ALT[img._i18nAlt];
      if (entry) img.alt = current === "pt" ? img._i18nAlt : entry[current];
    });

    document.querySelectorAll("[aria-label]").forEach((el) => {
      if (el.closest("[data-i18n-skip]") || el.matches(".menu, .themes__open")) return;
      if (!el._i18nAria) el._i18nAria = el.getAttribute("aria-label");
      const entry = ARIA[el._i18nAria];
      if (entry) {
        el.setAttribute("aria-label", current === "pt" ? el._i18nAria : entry[current]);
      }
    });
  }

  function updateMeta() {
    const meta = META[current];
    document.title = meta.title;

    const set = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    set('meta[name="description"]', "content", meta.description);
    set('meta[property="og:title"]', "content", meta.title);
    set('meta[property="og:description"]', "content", meta.description);
    set('meta[property="og:locale"]', "content", meta.locale);
    set('meta[name="twitter:title"]', "content", meta.title);
    set('meta[name="twitter:description"]', "content", meta.description);

    const ld = document.querySelector('script[type="application/ld+json"]');
    if (ld) {
      try {
        const data = JSON.parse(ld.textContent);
        data.description = meta.description;
        ld.textContent = JSON.stringify(data, null, 2);
      } catch (error) {
        /* JSON-LD inválido: mantém o original */
      }
    }
  }

  function updatePrivacyLinks() {
    document.querySelectorAll("[data-privacy-link]").forEach((link) => {
      link.href = "privacy_policy.html#" + current;
    });
  }

  function syncButtons() {
    document.querySelectorAll(".lang-option").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === current));
    });
  }

  function apply(lang, options) {
    const opts = options || {};
    current = LANGS.includes(lang) ? lang : "pt";
    missing.clear();

    document.documentElement.lang = HTML_LANG[current];
    translateText();
    translateAttributes();
    updateMeta();
    updatePrivacyLinks();
    syncButtons();

    if (opts.persist) store(current);
    if (opts.updateUrl) updateUrl(current);

    listeners.forEach((listener) => listener(current));
  }

  function init() {
    document.querySelectorAll(".lang-option").forEach((button) => {
      button.addEventListener("click", () => {
        apply(button.dataset.lang, { persist: true, updateUrl: true });
      });
    });

    const urlLang = langFromUrl();
    const initial = urlLang || readStored() || "pt";
    apply(initial, { persist: Boolean(urlLang) });

    let raw = null;
    try {
      raw = new URLSearchParams(location.search).get("lang");
    } catch (error) {
      raw = null;
    }

    if (raw) {
      if (!urlLang) clearUrlLang();
      else if (raw !== urlLang) updateUrl(urlLang);
    }
  }

  window.SlycalcI18n = {
    t,
    apply,
    onChange(listener) {
      listeners.push(listener);
    },
    missing() {
      return Array.from(missing);
    },
    get lang() {
      return current;
    },
  };

  init();
})();
