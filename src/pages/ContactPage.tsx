import { useState } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { locations } from '../data/locations';
import SectionTitle from '../components/ui/SectionTitle';
import Card from '../components/ui/Card';
import './ContactPage.css';

export default function ContactPage() {
  useDocumentTitle('Contact');

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert('Merci pour votre message ! (Formulaire de démonstration)');
  }

  return (
    <div className="contact-page section">
      <div className="container">
        <SectionTitle subtitle="N'hésitez pas à nous contacter">
          Contact
        </SectionTitle>

        <div className="contact-page__grid">
          <Card className="contact-page__info" hoverable={false}>
            <h3>Foyer Rural</h3>
            <div className="contact-page__detail">
              <strong>Adresse</strong>
              <p>Place de l'ancienne mairie<br />34680 Saint-Georges-d'Orques</p>
            </div>
            <div className="contact-page__detail">
              <strong>Téléphone</strong>
              <p>04.67.40.40.25</p>
            </div>
            <div className="contact-page__detail">
              <strong>Horaires de permanence</strong>
              <p>
                Lundi, Mercredi, Vendredi : 15h00 – 19h00<br />
                Mercredi : 10h00 – 12h00
              </p>
            </div>
          </Card>

          <Card className="contact-page__form-card" hoverable={false}>
            <h3>Écrivez-nous</h3>
            <form className="contact-page__form" onSubmit={handleSubmit}>
              <div className="contact-page__field">
                <label htmlFor="name">Votre nom *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
              <div className="contact-page__field">
                <label htmlFor="email">Votre e-mail *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
              <div className="contact-page__field">
                <label htmlFor="subject">Sujet</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>
              <div className="contact-page__field">
                <label htmlFor="message">Votre message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="contact-page__submit">
                Envoyer
              </button>
            </form>
          </Card>
        </div>

        <div className="contact-page__locations">
          <SectionTitle subtitle="Où se déroulent nos activités">
            Nos Lieux
          </SectionTitle>

          <div className="contact-page__locations-grid">
            {locations.map((loc) => (
              <Card key={loc.id} hoverable={false} className="contact-page__location">
                <h4>{loc.name}</h4>
                {loc.address && <p className="contact-page__address">{loc.address}</p>}
                <p className="contact-page__activity-count">
                  {loc.activities.length > 0
                    ? `${loc.activities.length} activité${loc.activities.length > 1 ? 's' : ''}`
                    : 'Siège administratif'}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
