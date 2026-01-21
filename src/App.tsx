import { Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';

function App() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'pt' : 'en');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">{t('app.welcome')}</h1>
      <Button onClick={toggleLanguage} variant="outline">
        <Globe className="mr-2 h-4 w-4" />
        {i18n.language.toUpperCase()}
      </Button>
    </div>
  );
}

export default App;
