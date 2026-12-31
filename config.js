/* TUDO o que se muda no site está aqui. Grava o ficheiro e atualiza a página.
   Links dos anúncios:  endereço-do-site/?a=ab1   ?a=ab2   ?a=jardim   ... (ver "anuncios" em baixo) */
window.CASA = {
  // ---------------------------------------------------------------- factos
  preco: '560.000 €',
  classe: 'C',                                   // classe energética do certificado
  factos: '196 m² num lote de 382 m², com garagem',   // linha por baixo do preço, no primeiro ecrã
  numeros: [['4', 'quartos'], ['3', 'casas de banho'], ['196 m²', 'área bruta'], ['382 m²', 'lote']],
  telefone: '+351 928 143 540',
  whatsapp: '351928143540',
  email: 'casa.cardal.aveiro@gmail.com',

  // ---------------------------------------------------------------- ligações (vazio = desligado)
  pedidos: '',                                   // endereço que recebe o formulário (ver ferramentas/recetor.gs). Enquanto estiver vazio, o pedido segue por WhatsApp
  medicao: '',                                   // endereço que recebe a medição das visitas (o mesmo)
  pixelMeta: '',                                 // número do pixel; só carrega depois de a pessoa aceitar

  // ---------------------------------------------------------------- textos de abertura
  // frase: debaixo do título · primeira: divisão por onde começa a visita · botao: botão principal
  aberturas: {
    geral:    { frase: 'Entre pelo telhado e veja a casa toda, divisão a divisão.', primeira: 'sala', botao: 'Abrir a casa' },
    jardim:   { frase: 'Laranjeiras, pátio e churrasqueira coberta, a 5 km da Universidade de Aveiro.', primeira: 'patio', botao: 'Abrir a casa' },
    sala:     { frase: 'Uma sala com lareira e saída para o pátio. Abra a casa e entre.', primeira: 'sala', botao: 'Abrir a casa' },
    cozinha:  { frase: 'Cozinha com mesa para todos os dias. Abra a casa e entre.', primeira: 'cozinha', botao: 'Abrir a casa' },
    suite:    { frase: 'Quatro quartos no 1.º andar, um deles em suíte com varanda.', primeira: 'suite', botao: 'Abrir a casa' },
    garagem:  { frase: 'Garagem fechada, pátio e um lote de 382 m². Veja a casa por dentro.', primeira: 'garagem', botao: 'Abrir a casa' },
    direta:   { frase: 'Vendida pelos proprietários, sem comissão de agência.', primeira: 'sala', botao: 'Abrir a casa' },
    porto:    { frase: 'Jardim, garagem e espaço, a cerca de 1 hora do Porto e 50 minutos de Coimbra.', primeira: 'patio', botao: 'Abrir a casa' },
    distancia:{ frase: 'Veja a casa toda a partir daqui. A primeira visita pode ser por videochamada.', primeira: 'sala', botao: 'Abrir a casa' }
  },

  // ---------------------------------------------------------------- um código por anúncio → que abertura mostra
  anuncios: {
    ab1: 'geral', ab2: 'geral', ab3: 'geral', ab4: 'sala',
    jardim: 'jardim', sala: 'sala', cozinha: 'cozinha', suite: 'suite', garagem: 'garagem',
    direta: 'direta', porto: 'porto', distancia: 'distancia', placard: 'geral',
    partilha: 'geral',                           // links enviados com o botão "Enviar a casa a alguém"
    teste: 'geral', eu: 'geral'                  // teste: conta, mas vê-se que é teste · eu: não conta (para abrires tu)
  },

  // ---------------------------------------------------------------- divisões
  // piso 1 = primeiro andar, 0 = rés do chão, fora = exterior
  divisoes: {
    sala:       { nome: 'Sala', piso: 0, medida: '7,8 × 4,2 m', frase: 'Zona de estar com lareira de um lado, mesa grande do outro, e portas de vidro para o pátio.', notas: ['Recuperador de calor', 'Saída direta para o pátio'] },
    cozinha:    { nome: 'Cozinha', piso: 0, medida: '7,8 × 4,0 m', frase: 'Bancada em L debaixo da janela, armários até ao teto e uma zona de refeições no outro topo.', notas: ['Fica equipada, exceto a máquina de lavar loiça', 'Ar condicionado'] },
    hall:       { nome: 'Entrada e escada', curto: 'Entrada', piso: 0, frase: 'Roupeiro à entrada, escada de madeira e corredor largo em cima.', notas: ['Roupeiro embutido', 'Arrecadação'] },
    wcrc:       { nome: 'Casa de banho do rés do chão', curto: 'WC', piso: 0, frase: 'Para quem está na sala ou no pátio, sem subir aos quartos.', notas: [] },
    suite:      { nome: 'Suíte', piso: 1, medida: '3,4 × 4,0 m, mais a entrada com roupeiro', frase: 'Quarto com varanda sobre o pátio, roupeiro a toda a largura e casa de banho privativa.', notas: ['Varanda', 'Casa de banho privativa', 'Ar condicionado'] },
    wcsuite:    { nome: 'Casa de banho da suíte', curto: 'WC da suíte', piso: 1, medida: '1,5 × 2,8 m', frase: 'Duche envidraçado, bancada de madeira e janela.', notas: ['Janela', 'Duche'] },
    quarto2:    { nome: 'Quarto 2', piso: 1, frase: 'Virado para o pátio, com janela alta e roupeiro embutido.', notas: ['Roupeiro embutido', 'Ar condicionado'] },
    quarto3:    { nome: 'Quarto 3', piso: 1, frase: 'Cama de casal, secretária e um roupeiro de três portas.', notas: ['Roupeiro embutido', 'Ar condicionado'] },
    quarto4:    { nome: 'Quarto 4', piso: 1, frase: 'Hoje é escritório. Tem a parede da rua toda em vidro e varanda.', notas: ['Varanda', 'Ar condicionado'] },
    wcbanheira: { nome: 'Casa de banho dos quartos', curto: 'WC', piso: 1, frase: 'Completa, com banheira e janela.', notas: ['Banheira', 'Janela'] },
    patio:      { nome: 'Pátio e jardim', piso: 'fora', medida: 'Lote de 382 m²', frase: 'A casa é de topo: o pátio dá a volta, com laranjeiras carregadas junto ao muro.', notas: ['Laranjeiras', 'Acesso de carro'] },
    churrasqueira: { nome: 'Churrasqueira coberta', titulo: 'Churrasqueira', piso: 'fora', frase: 'Grelha de alvenaria, bancada com lava-loiça e mesa corrida debaixo de telha.', notas: ['Bancada com lava-loiça'] },
    garagem:    { nome: 'Garagem', piso: 'fora', frase: 'Fechada, com portão seccionado e pátio à frente para manobrar.', notas: ['Garagem fechada'], legendas: { 1: 'Fotografia arrumada digitalmente' } }
  },
  // ordem da visita com scroll. O anúncio pode mudar a divisão por onde começa
  visita: ['sala', 'cozinha', 'suite', 'quartos', 'patio', 'churrasqueira', 'garagem'],
  // que fotografias aparecem na visita, por ordem (a primeira é a grande). As outras ficam na galeria
  destaque: { sala: [1, 2, 3], cozinha: [2, 3, 4], suite: [1, 2, 3], quarto2: [1, 2], quarto3: [1, 2], quarto4: [1, 4], patio: [2, 1, 3], churrasqueira: [1, 2], garagem: [2, 1] },

  // ---------------------------------------------------------------- frase grande por baixo do preço
  resumo: 'Moradia T4 de 2006, geminada de topo. 196 m² num lote de 382 m², com quatro quartos, três casas de banho, garagem fechada e jardim.',

  // ---------------------------------------------------------------- características
  ficha: [
    ['Tipo', 'Moradia T4 geminada, de topo'],
    ['Área bruta', '196 m² (164,8 m² de habitação e 31,3 m² de garagem e anexos)'],
    ['Lote', '382 m²'],
    ['Quartos', '4, um deles em suíte com varanda'],
    ['Casas de banho', '3'],
    ['Cá fora', 'Garagem fechada, arrecadação, jardim e churrasqueira coberta'],
    ['Sótão', 'Amplo, para arrumação'],
    ['Conforto', 'Ar condicionado, recuperador de calor, janelas com corte térmico e estores isolados'],
    ['Construção', '2006'],
    ['Fica na casa', 'Ar condicionado e cozinha equipada, exceto a máquina de lavar loiça']
  ],
  contas: [
    ['IMI', 'cerca de 400 € por ano'],
    ['Luz e gás', '100 € a 120 € por mês (agosto e setembro de 2026)'],
    ['Água, com rega', 'cerca de 70 € por mês (setembro de 2026)']
  ],
  distancias: [
    ['Universidade de Aveiro', '9 min', '5 km'],
    ['Hospital Infante D. Pedro', '9 min', '5,4 km'],
    ['A25, com ligação à A1', '9 min'],
    ['Centro e estação', '10 min'],
    ['Coimbra', '50 min'],
    ['Porto', '1 hora', 'aproximadamente']
  ],
  perguntas: [
    ['Porque vendem sem agência?', 'Preferimos que fale diretamente com quem conhece a casa, e assim não há comissão de agência.'],
    ['Quando fica livre?', 'Fica livre na data que o comprador precisar.'],
    ['Como é o aquecimento?', 'Ar condicionado e recuperador de calor. As janelas têm corte térmico e os estores são isolados.'],
    ['Tem problemas de humidade ou infiltrações?', 'Não temos conhecimento de humidades nem de infiltrações.'],
    ['Posso levar o meu banco ou um técnico a ver a casa?', 'Sim. Marcamos uma segunda visita para quem quiser vir com a família, um técnico ou o avaliador do banco.'],
    ['Como se faz uma proposta?', 'Por escrito, por email ou mensagem, com o valor, a forma de pagamento, o sinal, as datas e as condições. Respondemos em 48 horas.'],
    ['Quanto tempo demora até à escritura?', 'O contrato-promessa faz-se em cerca de 15 dias. A escritura costuma ser 60 a 90 dias depois, o tempo do crédito.']
  ]
};
