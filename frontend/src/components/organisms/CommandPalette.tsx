import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Command } from 'cmdk';
import { LayoutDashboard, Users, Briefcase, ClipboardList, Calendar, Settings } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setCommandPaletteOpen } from '@/store/slices/uiSlice';

const commands = [
  { label: 'Go to Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Go to Candidates', href: '/candidates', icon: Users },
  { label: 'Go to Jobs', href: '/jobs', icon: Briefcase },
  { label: 'Go to Assessments', href: '/assessments', icon: ClipboardList },
  { label: 'Go to Interviews', href: '/interviews', icon: Calendar },
  { label: 'Go to Settings', href: '/settings', icon: Settings },
];

export function CommandPalette() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const open = useAppSelector((state) => state.ui.commandPaletteOpen);

  const setOpen = (value: boolean) => dispatch(setCommandPaletteOpen(value));

  // Keyboard shortcut: Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen(!open);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const runCommand = (href: string) => {
    setOpen(false);
    navigate(href);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="overflow-hidden p-0 shadow-lg">
        <Command className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground">
          <div className="flex items-center border-b px-3">
            <Command.Input
              placeholder="Type a command or search..."
              className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          <Command.List className="max-h-[300px] overflow-y-auto p-2">
            <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
              No results found.
            </Command.Empty>
            <Command.Group heading="Navigation">
              {commands.map(({ label, href, icon: Icon }) => (
                <Command.Item
                  key={href}
                  onSelect={() => runCommand(href)}
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-sm aria-selected:bg-accent"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
