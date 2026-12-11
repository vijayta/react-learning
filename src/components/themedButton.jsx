import React, { useContext } from 'react';
import ThemeContext, { ThemeProvider } from './themeContext';

const buttonColors = ['red', 'green', 'blue', 'pink', 'grey'];

function ThemeButton({ children }) {
  const { theme, setTheme } = useContext(ThemeContext);
  const color = children;

  return (
    <button
      type="button"
      onClick={() => setTheme(color)}
      className="themeButton"
      style={{
        background: color,
        borderColor: theme === color ? '#111' : '#ccc',
      }}
    >
      {children}
    </button>
  );
}

function ThemeButtons() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      style={{
        background: theme,
      }}
      className="themeContainer"
    >
      <h1 style={{ color: theme === 'white' || theme === 'pink' ? '#111' : '#fff' }}>
        Theme Button
      </h1>
      <p style={{ color: theme === 'white' || theme === 'pink' ? '#111' : '#fff' }}>
        Current background: {theme}
      </p>
      {buttonColors.map((color) => (
        <ThemeButton key={color}>{color}</ThemeButton>
      ))}
    </div>
  );
}

export function ThemePage() {
  return (
    <ThemeProvider>
      <ThemeButtons />
    </ThemeProvider>
  );
}

export default ThemeButton;
