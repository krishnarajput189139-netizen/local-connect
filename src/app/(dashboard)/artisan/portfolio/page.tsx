import { Plus, Pencil } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const galleryPlaceholders = [
  "from-primary-500 to-secondary-400",
  "from-accent-400 to-primary-400",
  "from-secondary-400 to-accent-400",
  "from-primary-600 to-accent-300",
  "from-secondary-500 to-primary-300",
];

export default function ArtisanPortfolioPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Your story</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="craft">Craft</Label>
            <Input id="craft" defaultValue="Banarasi Silk Weaving" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="story">About you</Label>
            <Textarea
              id="story"
              rows={5}
              defaultValue="Third-generation weaver from Varanasi, specialising in handwoven Banarasi silk sarees using traditional zari techniques passed down through my family for over 60 years."
            />
          </div>
          <div className="flex justify-end">
            <Button>Save story</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>Gallery</CardTitle>
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" /> Add photo
          </Button>
        </CardHeader>
        <CardContent className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {galleryPlaceholders.map((gradient, i) => (
            <div key={i} className="relative aspect-square rounded-lg overflow-hidden group">
              <div className={`h-full w-full bg-gradient-to-br ${gradient}`} />
              <button className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors opacity-0 group-hover:opacity-100">
                <Pencil className="h-4 w-4 text-white" />
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
