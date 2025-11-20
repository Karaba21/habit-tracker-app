import { cn } from '@/lib/utils';
import { View, type ViewProps } from 'react-native';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, className, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  // Note: lightColor and darkColor are kept for backward compatibility but we prefer className
  return <View className={cn("bg-background", className)} style={style} {...otherProps} />;
}
