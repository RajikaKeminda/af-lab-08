import './App.css';
import Greeting from './components/Greeting';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Card from './components/Card';
import Button from './components/Button';
import Banner from './components/Banner';
import Testimonial from './components/Testimonial';

const sampleCards = [
  {
    image: 'https://placehold.co/300x200?text=Product+1',
    title: 'Wireless Headphones',
    description: 'Premium noise-cancelling headphones with 30-hour battery life.',
  },
  {
    image: 'https://placehold.co/300x200?text=Product+2',
    title: 'Smart Watch',
    description: 'Track your fitness, notifications, and more from your wrist.',
  },
  {
    image: 'https://placehold.co/300x200?text=Product+3',
    title: 'Mechanical Keyboard',
    description: 'Tactile switches and RGB lighting for the ultimate typing experience.',
  },
];

const sampleTestimonials = [
  {
    quote: 'This product completely changed the way I work. Highly recommend!',
    name: 'Alice Johnson',
    photo: 'https://placehold.co/80x80?text=AJ',
    role: 'Software Engineer',
  },
  {
    quote: 'Amazing quality and fast shipping. Will definitely order again.',
    name: 'Bob Smith',
    photo: 'https://placehold.co/80x80?text=BS',
    role: 'Designer',
  },
];

function App() {
  return (
    <div className="app">
      {/* Exercise 02 - NavBar */}
      <NavBar />

      <main className="main-content">
        {/* Exercise 01 - Greeting */}
        <section className="section">
          <Greeting />
        </section>

        {/* Exercise 03 - Banner */}
        <section className="section">
          <h2 className="section-title">Banner</h2>
          <Banner
            title="Summer Sale — Up to 50% Off!"
            subtitle="Limited time offer on selected products. Shop now and save big."
            ctaText="Shop Now"
            bgColor="#6366f1"
          />
        </section>

        {/* Exercise 03 - Button */}
        <section className="section">
          <h2 className="section-title">Buttons</h2>
          <div className="button-group">
            <Button label="Primary" variant="primary" size="large" />
            <Button label="Secondary" variant="secondary" size="medium" />
            <Button label="Danger" variant="danger" size="small" />
          </div>
        </section>

        {/* Exercise 03 - Card */}
        <section className="section">
          <h2 className="section-title">Products</h2>
          <div className="card-grid">
            {sampleCards.map((card) => (
              <Card key={card.title} {...card} />
            ))}
          </div>
        </section>

        {/* Exercise 03 - Testimonial */}
        <section className="section">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonial-grid">
            {sampleTestimonials.map((t) => (
              <Testimonial key={t.name} {...t} />
            ))}
          </div>
        </section>
      </main>

      {/* Exercise 03 - Footer */}
      <Footer />
    </div>
  );
}

export default App;
