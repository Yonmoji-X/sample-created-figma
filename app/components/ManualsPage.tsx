import { Plus, FileText, Clock, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface Manual {
  id: string;
  title: string;
  description: string;
  author: string;
  category: string;
  updatedAt: Date;
}

interface ManualsPageProps {
  onCreateManual: () => void;
  manuals: Manual[];
}

export function ManualsPage({ onCreateManual, manuals }: ManualsPageProps) {
  return (
    <div className="flex flex-col h-full">
      {/* ヘッダー */}
      <div className="border-b p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-semibold">マニュアル一覧</h1>
            <p className="text-sm text-muted-foreground">
              {manuals.length}件のマニュアル
            </p>
          </div>
          <Button onClick={onCreateManual}>
            <Plus className="mr-2 h-4 w-4" />
            新規作成
          </Button>
        </div>
        <Input placeholder="マニュアルを検索..." />
      </div>

      {/* マニュアルリスト */}
      <ScrollArea className="flex-1 p-4">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {manuals.map((manual) => (
            <Card key={manual.id} className="cursor-pointer hover:bg-accent transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <Badge variant="secondary">{manual.category}</Badge>
                </div>
                <CardTitle className="mt-2">{manual.title}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {manual.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {manual.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {manual.updatedAt.toLocaleDateString('ja-JP')}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
