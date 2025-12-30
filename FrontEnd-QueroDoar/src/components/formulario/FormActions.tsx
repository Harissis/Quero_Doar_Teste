interface FormActionsProps {
  children: React.ReactNode;
  className?: string;
}

export default function FormActions({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mt-8 w-full flex justify-between items-center ${className}`}>
      {children}
    </div>
  );
}

