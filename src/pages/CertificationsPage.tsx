import React from 'react';
import { Award, Maximize2 } from 'lucide-react';
import { Tilt3DCard } from '@/src/components/Tilt3DCard';
import { CERTIFICATIONS_DATA } from '@/src/data/siteData';
import { CertificationItem } from '@/src/types/portfolio';

interface CertificationsPageProps {
  onViewCertificate: (cert: CertificationItem) => void;
}

export const CertificationsPage: React.FC<CertificationsPageProps> = ({
  onViewCertificate,
}) => {
  return (
    <div className="bg-[#06070D] min-h-[75vh] py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-8 border-b border-white/10">
          <p className="text-sm font-medium text-blue-400">Credentials</p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Certifications
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
            Official certification earned by Rudra Kushwaha. Displayed directly from the original certificate image without modification.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {CERTIFICATIONS_DATA.map((cert) => (
            <Tilt3DCard key={cert.id} maxTilt={2.5} className="rounded-2xl">
              <article className="studio-card studio-card-hover rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 bg-white p-3 sm:p-5 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => onViewCertificate(cert)}
                    className="w-full cursor-pointer group relative block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded"
                    aria-label={`View larger preview of ${cert.title}`}
                  >
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.title} issued by ${cert.issuer} to ${cert.recipient}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain rounded transition-transform duration-200 group-hover:scale-[1.01]"
                    />
                  </button>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-medium text-blue-400">
                      <Award className="w-4 h-4" />
                      <span>Issued by {cert.issuer}</span>
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-bold text-white leading-snug">
                      {cert.title}
                    </h2>

                    <p className="mt-2 text-sm text-slate-300">
                      Recipient: {cert.recipient}
                    </p>

                    <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => onViewCertificate(cert)}
                      className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl transition-all cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </div>
              </article>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </div>
  );
};
