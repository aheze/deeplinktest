import './App.css'

function App() {
  const openApp = () => {
    let isBlurred = false;
    let didFallback = false;

    const handleBlur = () => {
      isBlurred = true;
    };

    const cleanupAndFallback = () => {
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
      
      if (isBlurred || didFallback) {
        return;
      }
      
      didFallback = true;
      
      if (window.confirm(`Open in "App Store"?`)) {
        window.top.location = "itms-appss://apps.apple.com/app/grok/id6670324846";
      }
    };

    const handleFocus = () => {
      isBlurred = false;
      cleanupAndFallback();
    };

    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);

    window.top.location = 'com.grokapp://imagine';
    setTimeout(cleanupAndFallback, 500);
  };

  return (
    <button onClick={openApp}>Open App</button>
  )
}

export default App
