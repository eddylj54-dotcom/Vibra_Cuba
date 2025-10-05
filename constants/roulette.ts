export interface RouletteOption {
  id: string;
  label: string;
  color: string;
  icon: string;
}

export const defaultRouletteOptions: RouletteOption[] = [
  { id: '1', label: 'Cantar', color: '#FF6B6B', icon: '🎤' },
  { id: '2', label: 'Bailar', color: '#4ECDC4', icon: '💃' },
  { id: '3', label: 'Contar chiste', color: '#FFE66D', icon: '😂' },
  { id: '4', label: 'Hacer ejercicio', color: '#95E1D3', icon: '💪' },
  { id: '5', label: 'Imitar alguien', color: '#F38181', icon: '🎭' },
  { id: '6', label: 'Preguntas y respuestas', color: '#AA96DA', icon: '❓' },
  { id: '7', label: 'Mostrar talento', color: '#FCBAD3', icon: '⭐' },
  { id: '8', label: 'Reto del chat', color: '#A8D8EA', icon: '🎯' },
];