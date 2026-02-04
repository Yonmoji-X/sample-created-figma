import { useState } from 'react';
import { AlertCircle, CheckCircle2, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Checkbox } from './ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { toast } from 'sonner';

interface Notification {
  id: string;
  question: string;
  askedBy: string;
  askedAt: Date;
  workspace: string;
  completed: boolean;
}

export function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      question: '新規顧客への初回訪問時の持参物について教えてください',
      askedBy: '山田 太郎',
      askedAt: new Date('2026-02-03T10:30:00'),
      workspace: '営業部',
      completed: false,
    },
    {
      id: '2',
      question: '海外出張の経費精算における為替レートの計算方法は？',
      askedBy: '佐藤 花子',
      askedAt: new Date('2026-02-03T09:15:00'),
      workspace: '営業部',
      completed: false,
    },
    {
      id: '3',
      question: '契約書の社内承認フローについて詳しく知りたいです',
      askedBy: '鈴木 一郎',
      askedAt: new Date('2026-02-02T16:45:00'),
      workspace: '営業部',
      completed: false,
    },
    {
      id: '4',
      question: '顧客情報の更新権限を持つのは誰ですか？',
      askedBy: '田中 美咲',
      askedAt: new Date('2026-02-02T14:20:00'),
      workspace: '営業部',
      completed: false,
    },
    {
      id: '5',
      question: 'プロジェクト提案書のテンプレートはありますか？',
      askedBy: '高橋 健太',
      askedAt: new Date('2026-02-01T11:00:00'),
      workspace: '営業部',
      completed: false,
    },
  ]);

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleToggleAll = () => {
    const uncompletedNotifications = notifications.filter((n) => !n.completed);
    if (selectedIds.size === uncompletedNotifications.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(uncompletedNotifications.map((n) => n.id)));
    }
  };

  const handleCompleteSelected = () => {
    if (selectedIds.size === 0) {
      toast.error('完了する項目を選択してください');
      return;
    }

    setNotifications((prev) =>
      prev.map((notification) =>
        selectedIds.has(notification.id)
          ? { ...notification, completed: true }
          : notification
      )
    );
    setSelectedIds(new Set());
    toast.success(`${selectedIds.size}件の追記依頼を完了しました`);
  };

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
    toast.success('削除しました');
  };

  const uncompletedNotifications = notifications.filter((n) => !n.completed);
  const completedNotifications = notifications.filter((n) => n.completed);

  return (
    <div className="flex flex-col h-full">
      {/* ヘッダー */}
      <div className="border-b p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-xl font-semibold">通知（追記依頼）</h1>
            <p className="text-sm text-muted-foreground">
              AIが回答できなかった質問 - {uncompletedNotifications.length}件の未完了
            </p>
          </div>
          <Button
            onClick={handleCompleteSelected}
            disabled={selectedIds.size === 0}
          >
            <CheckCircle2 className="mr-2 h-4 w-4" />
            選択を完了 ({selectedIds.size})
          </Button>
        </div>

        {uncompletedNotifications.length > 0 && (
          <div className="flex items-center gap-2">
            <Checkbox
              id="select-all"
              checked={selectedIds.size === uncompletedNotifications.length && uncompletedNotifications.length > 0}
              onCheckedChange={handleToggleAll}
            />
            <label htmlFor="select-all" className="text-sm cursor-pointer">
              すべて選択
            </label>
          </div>
        )}
      </div>

      {/* コンテンツ */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6 max-w-5xl mx-auto">
          {/* 未完了の通知 */}
          {uncompletedNotifications.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-medium text-muted-foreground">
                未完了
              </h2>
              {uncompletedNotifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`transition-all ${
                    selectedIds.has(notification.id)
                      ? 'ring-2 ring-primary'
                      : ''
                  }`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={selectedIds.has(notification.id)}
                        onCheckedChange={() => handleToggleSelect(notification.id)}
                        className="mt-1"
                      />
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0" />
                            <CardTitle className="text-base">
                              回答不可の質問
                            </CardTitle>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(notification.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <CardDescription className="text-base text-foreground">
                          {notification.question}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 pl-12">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <Badge variant="outline">{notification.workspace}</Badge>
                      <span>質問者: {notification.askedBy}</span>
                      <span>
                        {notification.askedAt.toLocaleDateString('ja-JP', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* 完了済みの通知 */}
          {completedNotifications.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-medium text-muted-foreground">
                完了済み
              </h2>
              {completedNotifications.map((notification) => (
                <Card key={notification.id} className="opacity-60">
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <CardTitle className="text-base line-through">
                            回答不可の質問
                          </CardTitle>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(notification.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <CardDescription className="text-base line-through">
                          {notification.question}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 pl-12">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <Badge variant="outline">{notification.workspace}</Badge>
                      <span>質問者: {notification.askedBy}</span>
                      <span>
                        {notification.askedAt.toLocaleDateString('ja-JP', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {notifications.length === 0 && (
            <div className="text-center py-12">
              <CheckCircle2 className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">追記依頼はありません</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
