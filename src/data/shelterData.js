// ID da planilha de gatinhos (o trecho da URL entre /d/ e /edit).
// Compartilhe a planilha como "Qualquer pessoa com o link" → Leitor.
// Vazio = o site usa os gatinhos de exemplo abaixo.
export const CATS_SHEET_ID = '17x8-qA5MLsik7LbLja8aMstFSUS77g1UGzn9jGigRnw';

export const SHELTER_CONFIG = {
    name: 'Gatinhos da Albita',
    tagline: 'Resgate, cuidado e adoção responsável de felinos.',
    pixKey: 'gatinhosdaalbita@gmail.com',
    pixHolder: 'Abrigo Gatinhos da Albita',
    instagram: '@gatinhosdaalbita',
    instagramUrl: 'https://www.instagram.com/gatinhosdaalbita/',
    instagramDmUrl: 'https://www.instagram.com/gatinhosdaalbita/',
    shopUrl: 'https://www.instagram.com/gatinhosdaalbita/',
    sponsorshipFormUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSdutbZvVbLcZcZIAlqcuaNDkme2BaELfW1qKCUWjPNJ50Uanw/viewform?usp=send_form',
    adoptionTermUrl:
      'https://docs.google.com/document/d/1xlj-xlQXB7V-W2_cOKDN47RUgYbRSXIWUbIfM_JLWYI/preview',
    city: 'Belo Horizonte - MG',
    heroImage:
      'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=1000&q=80',
  };
  
  export const NAV_LINKS = [
    { label: 'Início', href: '#inicio' },
    { label: 'Nossa história', href: '#nossa-historia' },
    { label: 'Gatinhos para Adoção', href: '#adocao' },
    { label: 'Como Ajudar', href: '#ajudar' },
    { label: 'Adoção Responsável', href: '#processo' },
  ];
  
  export const CATS_DATA = [
    {
      id: 1,
      name: 'Mingau',
      age: '4 meses',
      category: 'Filhotes',
      gender: 'Macho',
      temperament: 'Brincalhão e carinhoso',
      image:
        'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
      vaccinated: true,
      neutered: false,
      dewormed: true,
      fiv: false,
      felv: false,
      description:
        'Resgatado ainda bem pequeno, o Mingau adora bolinhas de papel, ronrona assim que ganha colo e se dá muito bem com outros gatos.',
    },
    {
      id: 2,
      name: 'Luna',
      age: '1 ano e 6 meses',
      category: 'Adultos',
      gender: 'Fêmea',
      temperament: 'Calma e companheira',
      image:
        'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80',
      vaccinated: true,
      neutered: true,
      dewormed: true,
      fiv: true,
      felv: false,
      description:
        'Luna é extremamente dócil e tranquila. Gosta de tirar cochilos perto da janela e fazer companhia silenciosa durante o dia.',
    },
    {
      id: 3,
      name: 'Frajola',
      age: '2 anos',
      category: 'Adultos',
      gender: 'Macho',
      temperament: 'Curioso e sociável',
      image:
        'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=800&q=80',
      vaccinated: true,
      neutered: true,
      dewormed: true,
      fiv: false,
      felv: false,
      description:
        'Muito inteligente e expressivo, recebe visitas na porta e adora petiscos. Já está castrado, vacinado e pronto para um lar telado.',
    },
    {
      id: 4,
      name: 'Amora',
      age: '3 meses',
      category: 'Filhotes',
      gender: 'Fêmea',
      temperament: 'Doce e observadora',
      image:
        'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?auto=format&fit=crop&w=800&q=80',
      vaccinated: true,
      neutered: false,
      dewormed: true,
      fiv: false,
      felv: false,
      description:
        'Pequena e muito apegada às pessoas. No começo observa tudo com atenção, mas em poucos minutos já está pedindo carinho na barriga.',
    },
    {
      id: 5,
      name: 'Bento',
      age: '3 anos',
      category: 'Adultos',
      gender: 'Macho',
      temperament: 'Zen e amoroso',
      image:
        'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=80',
      vaccinated: true,
      neutered: true,
      dewormed: true,
      fiv: false,
      felv: true,
      description:
        'O veterano mais tranquilo do abrigo. Ideal para apartamento ou para quem busca um companheiro calmo e afetuoso.',
    },
    {
      id: 6,
      name: 'Pipoca',
      age: '5 meses',
      category: 'Filhotes',
      gender: 'Fêmea',
      temperament: 'Cheia de energia',
      image:
        'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=800&q=80',
      vaccinated: true,
      neutered: true,
      dewormed: true,
      fiv: false,
      felv: false,
      description:
        'Faz jus ao nome: pula, corre atrás de varinhas e transforma qualquer caixa de papelão em brinquedo. Castrada e vacinada.',
    },
  ];
  
  export const ADOPTION_STEPS = [
    {
      step: 1,
      title: 'Conversa inicial',
      description:
        'Você chama a gente no Instagram, conta um pouco sobre sua rotina, outros pets e o ambiente da casa.',
    },
    {
      step: 2,
      title: 'Visita ao abrigo',
      description:
        'Agendamos uma visita para você conhecer o gatinho de seu interesse e ter a oportunidade de encontrar um novo companheiro.',
    },
    {
      step: 3,
      title: 'Segurança do espaço',
      description:
        'Pedimos fotos e/ou vídeos do espaço devidamente telado para avaliação. Basculantes, varandas, áreas privativas e coberturas também precisam de proteção.',
    },
    {
      step: 4,
      title: 'Entrega e assinatura do termo',
      description:
        'Levamos o gatinho até você, verificamos as telas e, se necessário, orientamos sobre ajustes. A assinatura do termo de responsabilidade também é feita nesse momento.',
    },
  ];
