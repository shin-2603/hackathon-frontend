import React from "react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [min_price, setMin_price] = useState(0);
  const [max_price, setMax_price] = useState(10000);
  const [condition, setCondition] = useState("");
  const [shipping_payer, setShipping_payer] = useState("");
  const [color, setColor] = useState("");
  return (
    <div className="flex flex-1">
      <div className="flex-col space-y-4 w">
        <h3>商品を検索</h3>
        <div>
          <Button>商品を検索</Button>
        </div>
        <div>
          <Label>フリーワード検索</Label>
          <Input />
        </div>
        <div>
          <Label>カテゴリー</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue placeholder="選択してください" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Women">女性もの</SelectItem>
              <SelectItem value="Men">男性もの</SelectItem>
              <SelectItem value="Toys & Collectibles">
                おもちゃ・グッズ
              </SelectItem>
              <SelectItem value="Kids">子供むけ</SelectItem>
              <SelectItem value="Home">インテリア・住まい・小物</SelectItem>
              <SelectItem value="Electronics">電子機器・家電</SelectItem>
              <SelectItem value="Beauty">美容</SelectItem>
              <SelectItem value="Vintage & collectibles">
                骨董品・蒐集物
              </SelectItem>
              <SelectItem value="Books">本・マンガ・雑誌</SelectItem>
              <SelectItem value="Sports & outdoors">スポーツ</SelectItem>
              <SelectItem value="medium">アクセサリー・雑貨</SelectItem>
              <SelectItem value="Office">文房具・オフィス用品</SelectItem>
              <SelectItem value="Garden & Outdoor">
                ガーデニング・アウトドア
              </SelectItem>
              <SelectItem value="Arts & Crafts">手芸</SelectItem>
              <SelectItem value="Tools">工具・DIY </SelectItem>
              <SelectItem value="Pet Supplies">ペット用品</SelectItem>
              <SelectItem value="Handmade">ハンドメイド</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex-col">
          <Label>価格帯</Label>
          <div className="flex">
            <Input />
            <p>～</p>
            <Input />
          </div>
        </div>
        <div>
          <Label>商品の状態</Label>
          <Select value={condition} onValueChange={setCondition}>
            <SelectTrigger>
              <SelectValue placeholder="選択してください" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Good">新品・未使用</SelectItem>
              <SelectItem value="New">目立った傷・汚れ無し</SelectItem>
              <SelectItem value="Like new">やや傷・汚れあり</SelectItem>
              <SelectItem value="Fair">傷・汚れあり</SelectItem>
              <SelectItem value="Poor">全体的に状態が悪い</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>ブランド名</Label>
          <div>
            <Input />
          </div>
        </div>
        <div>
          <Label>サイズ</Label>
          <div>
            <Input />
          </div>
        </div>
        <div>
          <Label>色</Label>
          <div>
            <Input />
          </div>
        </div>
        <div>
          <Label>送料の負担</Label>
          <Select value={shipping_payer} onValueChange={setShipping_payer}>
            <SelectTrigger>
              <SelectValue placeholder="選択してください" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="seller">売り手</SelectItem>
              <SelectItem value="buyer">買い手</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div>
        <h1>商品一覧</h1>
        <section></section>
        <div>
          <div>
            <div></div>
            <Button></Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
