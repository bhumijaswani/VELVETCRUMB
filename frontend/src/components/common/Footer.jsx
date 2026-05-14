import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-cocoa-800 text-cream-200 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🎂</span>
              <span className="font-display text-2xl font-bold text-gold-300">VelvetCrumb</span>
            </div>
            <p className="font-accent text-lg text-cream-300 mb-3">baked with love</p>
            <p className="text-sm text-cream-300/80 leading-relaxed max-w-xs">
              Artisan cakes, pastries & breads crafted fresh daily using the finest ingredients. From our kitchen to your table.
            </p>
          </div>
          <div>
            <h4 className="font-display font-bold text-gold-300 mb-3">Explore</h4>
            <ul className="space-y-2 text-sm">
              {[['/', 'Home'], ['/menu', 'Full Menu'], ['/menu/cakes', 'Cakes'], ['/menu/pastries', 'Pastries'], ['/menu/breads', 'Breads']].map(([to, label]) => (
                <li key={to}><Link to={to} className="hover:text-gold-300 transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-gold-300 mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-cream-300/80">
              <li>📍 23 Bakery Lane, Mumbai</li>
              <li>📞 +91 98765 43210</li>
              <li>✉️ hello@velvetcrumb.com</li>
              <li className="pt-2">🕐 Mon–Sat: 8am – 9pm</li>
              <li>🕐 Sun: 9am – 6pm</li>
            </ul>
          </div>
        </div>
        <hr className="border-cocoa-600 mb-4" />
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-cream-300/60">
          <p>© {new Date().getFullYear()} VelvetCrumb. All rights reserved.</p>
          <p className="mt-1 sm:mt-0">Built for SPM & Software Metrics study 🎓</p>
        </div>
      </div>
    </footer>
  );
}
