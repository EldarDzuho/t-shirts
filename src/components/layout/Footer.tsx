import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { footerLinks } from '@/data/navigation';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#08080c] text-gray-300 border-t border-purple-500/10">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <span className="text-xl font-bold text-white">Shirt Shop</span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Vaš pouzdani partner za personalizirane majice. Kreirajte jedinstvene
              dizajne sa našim 3D editorom.
            </p>
            <div className="space-y-3">
              <a
                href="tel:+38733571111"
                className="flex items-center gap-3 text-gray-400 hover:text-purple-400 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>033 571 111</span>
              </a>
              <a
                href="mailto:info@shirtshop.ba"
                className="flex items-center gap-3 text-gray-400 hover:text-purple-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>info@shirtshop.ba</span>
              </a>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>Sarajevo, BiH</span>
              </div>
            </div>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Podrška</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Pravne informacije</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-purple-500/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Shirt Shop. Sva prava zadržana.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
