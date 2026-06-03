require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./src/models/user.model');
const Resena = require('./src/models/resena.model');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Conectado a MongoDB');

    await User.deleteMany({});
    await Resena.deleteMany({});
    console.log('Datos anteriores eliminados');

    const users = await User.create([
      { nombre: 'Carlos Mendoza', email: 'carlos@email.com', password: 'password123' },
      { nombre: 'María García', email: 'maria@email.com', password: 'password123' },
      { nombre: 'Andrés López', email: 'andres@email.com', password: 'password123' },
      { nombre: 'Valentina Restrepo', email: 'valentina@email.com', password: 'password123' },
      { nombre: 'Felipe Ortiz', email: 'felipe@email.com', password: 'password123' },
      { nombre: 'Sofía Henao', email: 'sofia@email.com', password: 'password123' },
    ]);
    console.log('6 usuarios creados');

    const resenas = [
      {
        calificacion: 5,
        fechaVisita: new Date('2026-05-15'),
        observaciones: 'El tomahawk estuvo simplemente espectacular. Punto término medio perfecto, acompañado de un chimichurri artesanal que realzó todos los sabores. El ambiente del lugar es inigualable, y la atención del personal fue de primera. Sin duda volveremos cada mes.',
        usuario: users[0]._id,
      },
      {
        calificacion: 5,
        fechaVisita: new Date('2026-05-10'),
        observaciones: 'El mejor corte de carne que he probado en Envigado. El dry aged de 21 días se derrite en la boca. La entrada de carpaccio de res con trufa y parmesano es imperdible. El sommelier nos recomendó un Malbec argentino que maridó perfectamente.',
        usuario: users[1]._id,
      },
      {
        calificacion: 4,
        fechaVisita: new Date('2026-04-28'),
        observaciones: 'El costillar BBQ estaba delicioso, carne muy tierna y la salsa ahumada le da un toque único. Las papas gratinadas con queso azul son adictivas. Solo le pongo 4 estrellas porque el postre de maracuyá no me convenció tanto, muy ácido para mi gusto.',
        usuario: users[2]._id,
      },
      {
        calificacion: 5,
        fechaVisita: new Date('2026-04-20'),
        observaciones: 'Fuimos a cenar por nuestro aniversario y fue una experiencia inolvidable. El ojo de bife con costra de pimienta y salsa demiglace es una obra maestra. Nos regalaron un postre sorpresa de chocolate belga que estaba divino. El chef salió a preguntar cómo estaba todo, un detallazo.',
        usuario: users[0]._id,
      },
      {
        calificacion: 4,
        fechaVisita: new Date('2026-05-05'),
        observaciones: 'El New York Strip con mantequilla de hierbas es espectacular, punto exacto como lo pedí. Las verduras salteadas como acompañante son frescas y crocantes. El único pero es que el tiempo de espera fue un poco largo (30 min), pero valió la pena totalmente.',
        usuario: users[1]._id,
      },
      {
        calificacion: 5,
        fechaVisita: new Date('2026-05-18'),
        observaciones: 'Llegamos por recomendación de un amigo y superó todas las expectativas. El rib eye con costra de pimienta estaba en su punto exacto. La tabla de cortes para compartir es perfecta para probar varios estilos. El tiramisú de postre fue el broche de oro.',
        usuario: users[3]._id,
      },
      {
        calificacion: 3,
        fechaVisita: new Date('2026-05-12'),
        observaciones: 'El lomo fino estaba bueno pero no exceptional para el precio. La carne la pedí término medio y llegó un punto más cocida. El servicio fue atento pero lento. El ambiente eso sí es muy agradable y la carta de vinos tiene buenas opciones. Volvería a darles otra oportunidad.',
        usuario: users[4]._id,
      },
      {
        calificacion: 5,
        fechaVisita: new Date('2026-05-22'),
        observaciones: 'Simplemente el mejor restaurante de carne en todo Antioquia. El secreto está en su dry aged de 28 días, un sabor concentrado y textura increíble. La atención es personalizada, el chef viene a la mesa a explicar cada corte. El brownie con helado de vainilla casero es celestial.',
        usuario: users[5]._id,
      },
      {
        calificacion: 4,
        fechaVisita: new Date('2026-05-08'),
        observaciones: 'Pedí el churrasco con chimichurri y papas rústicas, todo delicioso. La carne muy bien cocinada y el chimichurri tiene un toque secreto que lo hace único. El lugar es ideal para ir en grupo, tiene un ambiente acogedor y la música en vivo los fines de semana es un plus.',
        usuario: users[2]._id,
      },
      {
        calificacion: 5,
        fechaVisita: new Date('2026-05-25'),
        observaciones: 'Fui con mi familia a celebrar el cumpleaños de mi papá y fue una experiencia maravillosa. El ojo de bife es espectacular, pero lo que más nos sorprendió fue la entrada de tartar de res con yema de codorniz. El servicio es atento sin ser intrusivo. Volveremos pronto.',
        usuario: users[3]._id,
      },
      {
        calificacion: 4,
        fechaVisita: new Date('2026-05-20'),
        observaciones: 'Excelente relación calidad-precio. El menú ejecutivo de medio día es una ganga para la calidad que ofrecen. El corte del día con acompañantes y postre por un precio muy razonable. La limpieza y presentación de los platos es impecable. Perfecto para una comida de negocios.',
        usuario: users[4]._id,
      },
      {
        calificacion: 5,
        fechaVisita: new Date('2026-05-28'),
        observaciones: 'Vine desde Medellín solo por probar este restaurante y valió cada minuto del viaje. El Wagyu angus es una experiencia que todo amante de la carne debe vivir al menos una vez. Se deshace en la boca. Los acompañamientos son igual de buenos, especialmente las verduras salteadas con trufa.',
        usuario: users[5]._id,
      },
      {
        calificacion: 4,
        fechaVisita: new Date('2026-05-14'),
        observaciones: 'El ambiente es espectacular, decoración muy cuidada con detalles blaugrana que le dan personalidad. La carne es de primera calidad y la carta de vinos tiene una selección muy variada. El único detalle es que el estacionamiento es limitado, pero el servicio de valet parking ayuda.',
        usuario: users[0]._id,
      },
      {
        calificacion: 5,
        fechaVisita: new Date('2026-04-15'),
        observaciones: 'Pedí el filete mignon envuelto en tocino con salsa de champiñones y fue la mejor decisión de la noche. La carne estaba tan suave que se cortaba con el tenedor. El risotto de parmesano que pedí como acompañante estaba en su punto exacto. Un verdadero templo de la carne.',
        usuario: users[1]._id,
      },
      {
        calificacion: 3,
        fechaVisita: new Date('2026-04-10'),
        observaciones: 'El lugar es bonito y la atención es buena, pero la carne me pareció cara para lo que ofrece. Hay otros restaurantes en Envigado con mejor relación calidad-precio. Los postres caseros salvaban la experiencia, el cheesecake de maracuyá estaba realmente bueno.',
        usuario: users[2]._id,
      },
    ];

    await Resena.create(resenas);
    console.log('15 reseñas creadas exitosamente');
    console.log('\n--- Credenciales de prueba ---');
    console.log('Email: carlos@email.com / Contraseña: password123');
    console.log('Email: maria@email.com / Contraseña: password123');
    console.log('Email: andres@email.com / Contraseña: password123');
    console.log('Email: valentina@email.com / Contraseña: password123');
    console.log('Email: felipe@email.com / Contraseña: password123');
    console.log('Email: sofia@email.com / Contraseña: password123');

    await mongoose.disconnect();
    console.log('\nSeed completado ✅');
    process.exit(0);
  } catch (error) {
    console.error('Error en seed:', error);
    process.exit(1);
  }
};

seed();
