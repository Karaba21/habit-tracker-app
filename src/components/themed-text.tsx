import { cn } from '@/lib/utils';
import { Text, type TextProps } from 'react-native';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  className,
  ...rest
}: ThemedTextProps) {
  return (
    <Text
      className={cn(
        "text-foreground",
        type === 'default' && "text-base text-foreground",
        type === 'title' && "text-4xl font-bold tracking-tight text-foreground",
        type === 'defaultSemiBold' && "text-lg font-semibold tracking-tight text-foreground",
        type === 'subtitle' && "text-2xl font-bold tracking-tight text-foreground",
        type === 'link' && "text-base text-primary underline",
        className
      )}
      style={style}
      {...rest}
    />
  );
}
