interface BadgeProps {
  children: string;
  variant?: 'default' | 'warm' | 'cream';
}

const variants = {
  default: 'bg-coffee/10 text-coffee border-coffee/20',
  warm: 'bg-amber-100 text-amber-700 border-amber-200',
  cream: 'bg-cream text-coffee-muted border-beige',
};

export default function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
