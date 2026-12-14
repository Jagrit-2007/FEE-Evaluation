import { useToast } from '../hooks/useToast';

export default function Toast() {
  const { toast } = useToast();

  return (
    <div className={`elossence-toast${toast.visible ? ' show' : ''}`}>
      <span className="toast-icon">{toast.message ? toast.icon : ''}</span>
      <span>{toast.message}</span>
    </div>
  );
}
