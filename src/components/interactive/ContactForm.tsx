import { useForm, ValidationError } from '@formspree/react';

interface Props {
  formspreeId: string;
}

export default function ContactForm({ formspreeId }: Props) {
  const [state, handleSubmit] = useForm(formspreeId);

  if (state.succeeded) {
    return (
      <div className="form-success">
        <p className="form-success__title">Message envoyé !</p>
        <p className="form-success__body">Je vous répondrai dans les plus brefs délais.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form-field">
        <label htmlFor="name" className="form-label">Nom *</label>
        <input id="name" name="name" type="text" required className="form-input" />
      </div>

      <div className="form-field">
        <label htmlFor="email" className="form-label">Email *</label>
        <input id="email" name="email" type="email" required className="form-input" />
        <ValidationError field="email" prefix="Email" errors={state.errors} className="form-error" />
      </div>

      <div className="form-field">
        <label htmlFor="phone" className="form-label">Téléphone</label>
        <input id="phone" name="phone" type="tel" className="form-input" />
      </div>

      <div className="form-field">
        <label htmlFor="message" className="form-label">Message *</label>
        <textarea id="message" name="message" required rows={5} className="form-input" />
        <ValidationError field="message" prefix="Message" errors={state.errors} className="form-error" />
      </div>

      <button
        type="submit"
        disabled={state.submitting}
        className="btn btn--primary btn--full"
      >
        {state.submitting ? 'Envoi en cours…' : 'Envoyer le message'}
      </button>
    </form>
  );
}
