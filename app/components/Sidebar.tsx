import { MessageSquare, FileText, Users, Settings, ChevronDown, Bell } from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  currentWorkspace: string;
  onWorkspaceChange: (workspace: string) => void;
  notificationCount?: number;
}

export function Sidebar({ currentPage, onNavigate, currentWorkspace, onWorkspaceChange, notificationCount }: SidebarProps) {
  const workspaces = ['営業部', '開発部', '人事部', 'マーケティング部'];

  return (
    <div className="w-64 border-r bg-background flex flex-col h-full">
      {/* ワークスペース選択 */}
      <div className="p-4 border-b">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full justify-between">
              {currentWorkspace}
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            {workspaces.map((workspace) => (
              <DropdownMenuItem
                key={workspace}
                onClick={() => onWorkspaceChange(workspace)}
              >
                {workspace}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* ナビゲーションメニュー */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          <Button
            variant={currentPage === 'chat' ? 'secondary' : 'ghost'}
            className="w-full justify-start"
            onClick={() => onNavigate('chat')}
          >
            <MessageSquare className="mr-2 h-4 w-4" />
            チャット
          </Button>
          <Button
            variant={currentPage === 'manuals' ? 'secondary' : 'ghost'}
            className="w-full justify-start"
            onClick={() => onNavigate('manuals')}
          >
            <FileText className="mr-2 h-4 w-4" />
            マニュアル一覧
          </Button>
          <Button
            variant={currentPage === 'notifications' ? 'secondary' : 'ghost'}
            className="w-full justify-start relative"
            onClick={() => onNavigate('notifications')}
          >
            <Bell className="mr-2 h-4 w-4" />
            通知（追記依頼）
            {notificationCount && notificationCount > 0 && (
              <Badge className="ml-auto bg-destructive text-destructive-foreground">
                {notificationCount}
              </Badge>
            )}
          </Button>
        </div>
      </ScrollArea>

      {/* 下部メニュー */}
      <div className="p-2 border-t space-y-1">
        <Button
          variant={currentPage === 'account' ? 'secondary' : 'ghost'}
          className="w-full justify-start"
          onClick={() => onNavigate('account')}
        >
          <Users className="mr-2 h-4 w-4" />
          アカウント管理
        </Button>
        <Button
          variant={currentPage === 'settings' ? 'secondary' : 'ghost'}
          className="w-full justify-start"
          onClick={() => onNavigate('settings')}
        >
          <Settings className="mr-2 h-4 w-4" />
          設定
        </Button>
      </div>
    </div>
  );
}