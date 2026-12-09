import React from 'react';
import {
  ExternalLink,
  CheckCircle2,
  Clock,
  ShieldCheck,
  GraduationCap,
  Award,
  BadgeCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS, I18N_CERTIFICATIONS } from '../data/translations';

export const CertificationsSection: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].certifications;

  const verifiedCount = I18N_CERTIFICATIONS.filter((c) => c.status === 'Verificada').length;
  const publicBadgesCount = I18N_CERTIFICATIONS.filter((c) => Boolean(c.credentialUrl)).length;

  return (
    <section id="certificaciones" className="section-padding section-band-alt certifications-section">
      <div className="container">
        {/* Encabezado editorial */}
        <div className="editorial-header">
          <div className="editorial-header-main">
            <span className="section-eyebrow">03 / {t.tag}</span>
            <h2>{t.title}</h2>
          </div>
          <p className="editorial-header-desc">{t.subtitle}</p>
        </div>

        {/* Resumen rápido de respaldo académico y certificaciones */}
        <div className="certs-summary-strip">
          <div className="surface-card certs-summary-item is-primary">
            <div className="certs-summary-icon">
              <GraduationCap size={18} aria-hidden="true" />
            </div>
            <div className="certs-summary-text">
              <strong>{t.summaryBar.degreeValue}</strong>
              <span>{t.summaryBar.degreeLabel}</span>
            </div>
          </div>

          <div className="surface-card certs-summary-item">
            <div className="certs-summary-icon">
              <BadgeCheck size={18} aria-hidden="true" />
            </div>
            <div className="certs-summary-text">
              <strong>{verifiedCount}</strong>
              <span>{t.summaryBar.verifiedLabel}</span>
            </div>
          </div>

          <div className="surface-card certs-summary-item">
            <div className="certs-summary-icon">
              <Award size={18} aria-hidden="true" />
            </div>
            <div className="certs-summary-text">
              <strong>{publicBadgesCount}</strong>
              <span>{t.summaryBar.badgesLabel}</span>
            </div>
          </div>
        </div>

        {/* Banner principal de Título Universitario y Cédula Profesional */}
        <div className="degree-banner">
          <div className="degree-banner-main">
            <div className="degree-icon-emblem" aria-hidden="true">
              <GraduationCap size={28} />
            </div>

            <div className="degree-banner-body">
              <div className="degree-banner-badges">
                <span className="degree-eyebrow">{t.degreeCard.tag}</span>
                <span className="degree-status-pill">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>{t.degreeCard.status}</span>
                </span>
              </div>

              <h3 className="degree-title">{t.degreeCard.title}</h3>
              <p className="degree-institution">{t.degreeCard.institution}</p>
              <p className="degree-desc">{t.degreeCard.description}</p>

              <div className="degree-highlights">
                {t.degreeCard.highlights.map((item) => (
                  <span key={item} className="degree-highlight-chip">
                    <CheckCircle2 size={13} aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="degree-banner-seal">
            <div className="degree-seal-icon" aria-hidden="true">
              <ShieldCheck size={22} />
            </div>
            <div className="degree-seal-copy">
              <strong>{t.degreeCard.sealTitle}</strong>
              <span>{t.degreeCard.sealSubtitle}</span>
            </div>
          </div>
        </div>

        {/* Rejilla balanceada 3×2 de certificaciones */}
        <div className="certifications-grid">
          {I18N_CERTIFICATIONS.map((cert) => {
            const isVerified = cert.status === 'Verificada';

            return (
              <div
                key={cert.id}
                className={`surface-card cert-card ${cert.featured ? 'cert-card-featured' : ''} ${!isVerified ? 'cert-card-pending' : ''}`}
              >
                <div className="cert-card-top">
                  <div className="cert-icon-wrapper">
                    {isVerified ? (
                      <ShieldCheck size={20} className="cert-icon verified" aria-hidden="true" />
                    ) : (
                      <Clock size={20} className="cert-icon pending" aria-hidden="true" />
                    )}
                  </div>

                  <div className="cert-top-badges">
                    {cert.featured && (
                      <span className="cert-featured-chip">{t.featuredBadge}</span>
                    )}
                    <span className={`status-tag ${isVerified ? 'status-emerald' : 'status-violet'}`}>
                      {isVerified ? (
                        <>
                          <CheckCircle2 size={12} aria-hidden="true" />
                          <span>{t.verified}</span>
                        </>
                      ) : (
                        <>
                          <Clock size={12} aria-hidden="true" />
                          <span>{t.pending}</span>
                        </>
                      )}
                    </span>
                  </div>
                </div>

                <div className="cert-card-body">
                  <span className="cert-tag">{cert.tag[language]}</span>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                </div>

                <div className="cert-card-footer">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn btn-sm cert-action-btn ${cert.featured ? 'btn-primary' : 'btn-secondary'}`}
                    >
                      <span>{t.btnView}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : isVerified ? (
                    <div className="cert-verified-pill cert-verified-note">
                      <ShieldCheck size={14} className="text-accent-green" aria-hidden="true" />
                      <span>{cert.notes?.[language] || t.verifiedNoLink}</span>
                    </div>
                  ) : (
                    <div className="cert-pending-tag">
                      <Clock size={13} aria-hidden="true" />
                      <span>{cert.notes?.[language] || t.pendingNotes}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
