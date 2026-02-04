import { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { toast } from 'sonner';

interface CreateManualPageProps {
  onBack: () => void;
  onSave: (manual: {
    title: string;
    description: string;
    category: string;
    content: string;
  }) => void;
}

export function CreateManualPage({ onBack, onSave }: CreateManualPageProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [content, setContent] = useState('');

  const handleSave = () => {
    if (!title || !category || !content) {
      toast.error('タイトル、カテゴリ、内容は必須です');
      return;
    }

    onSave({ title, description, category, content });
    toast.success('マニュアルを作成しました');
  };

  return (
    <div className="flex flex-col h-full">
      {/* ヘッダー */}
      <div className="border-b p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="font-semibold">新規マニュアル作成</h1>
              <p className="text-sm text-muted-foreground">
                マニュアルの情報を入力してください
              </p>
            </div>
          </div>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            保存
          </Button>
        </div>
      </div>

      {/* フォーム */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">タイトル *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="マニュアルのタイトルを入力"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">説明</Label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="マニュアルの簡単な説明を入力"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">カテゴリ *</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="category">
                <SelectValue placeholder="カテゴリを選択" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="業務手順">業務手順</SelectItem>
                <SelectItem value="技術文書">技術文書</SelectItem>
                <SelectItem value="社内規定">社内規定</SelectItem>
                <SelectItem value="FAQ">FAQ</SelectItem>
                <SelectItem value="その他">その他</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">内容 *</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="マニュアルの内容を入力してください&#10;&#10;詳細な手順やガイドラインを記載できます。"
              className="min-h-[400px] resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
