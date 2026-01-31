import { useTheme } from '../../context/ThemeContext';
import { Switch } from 'react-native';

const { theme, toggleTheme } = useTheme();

<Switch value={theme === 'dark'} onValueChange={toggleTheme} />