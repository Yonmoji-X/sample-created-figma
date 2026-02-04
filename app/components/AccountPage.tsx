import { User, Mail, Building } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';

export function AccountPage() {
  return (
    <div className="flex flex-col h-full">
      {/* ヘッダー */}
      <div className="border-b p-4">
        <h1 className="font-semibold">アカウント管理</h1>
        <p className="text-sm text-muted-foreground">
          プロフィール情報を管理します
        </p>
      </div>

      {/* コンテンツ */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* プロフィール */}
          <Card>
            <CardHeader>
              <CardTitle>プロフィール</CardTitle>
              <CardDescription>
                あなたの基本情報を表示・編集します
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarFallback>
                    <User className="h-8 w-8" />
                  </AvatarFallback>
                </Avatar>
                <Button variant="outline">画像を変更</Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">名前</Label>
                <Input id="name" defaultValue="山田 太郎" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">メールアドレス</Label>
                <div className="flex gap-2">
                  <Mail className="h-5 w-5 text-muted-foreground mt-2" />
                  <Input id="email" type="email" defaultValue="yamada@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">部署</Label>
                <div className="flex gap-2">
                  <Building className="h-5 w-5 text-muted-foreground mt-2" />
                  <Input id="department" defaultValue="営業部" />
                </div>
              </div>

              <Button>変更を保存</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
