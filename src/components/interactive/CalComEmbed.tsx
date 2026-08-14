import { useEffect, useState } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';

interface Props {
  calLink: string;
}

const PLACEHOLDER = 'laury-dernoncourt/consultation';

export default function CalComEmbed({ calLink }: Props) {
  const [ready, setReady] = useState(false);

  const isConfigured = calLink && calLink !== PLACEHOLDER;

  useEffect(() => {
    if (!isConfigured) return;
    (async () => {
      const cal = await getCalApi({ namespace: 'rdv' });
      cal('ui', {
        theme: 'light',
        cssVarsPerTheme: {
          light: { 'cal-brand': '#8A9E9E' },
        },
        hideEventTypeDetails: false,
        layout: 'month_view',
      });
      setReady(true);
    })();
  }, [calLink, isConfigured]);

  if (!isConfigured) {
    return (
      <div className="cal-placeholder">
        <p className="cal-placeholder__text">
          Calendrier de réservation en cours de configuration.
        </p>
        <a
          href="mailto:laury.diet@gmail.com"
          className="btn btn--primary"
        >
          Contacter par email pour un rendez-vous
        </a>
      </div>
    );
  }

  return (
    <Cal
      namespace="rdv"
      calLink={calLink}
      style={{ width: '100%', minHeight: '600px', colorScheme: 'light' }}
      config={{ layout: 'month_view', theme: 'light' }}
    />
  );
}
