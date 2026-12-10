type Props = {
  children: string;
};

export function Tag({ children }: Props) {
  return (
    <li className="rounded-full border border-line bg-raised px-3 py-1 font-mono text-xs text-muted">
      {children}
    </li>
  );
}
