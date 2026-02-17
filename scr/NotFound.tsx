import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Plus, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "../lib/queryClient";
import { Sponsor, InsertSponsor } from "../../shared/schema";

export default function AdminDashboard() {
  const [newName, setNewName] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: sponsors = [] } = useQuery<Sponsor[]>({
    queryKey: ["/api/sponsors"]
  });

  const addMutation = useMutation({
    mutationFn: async (sponsor: InsertSponsor) => {
      const res = await apiRequest("POST", "/api/sponsors", sponsor);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sponsors"] });
      setNewName("");
      setNewDescription("");
      setNewUrl("");
      toast({ title: "Sponsor added successfully" });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/sponsors/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sponsors"] });
      toast({ title: "Sponsor removed" });
    }
  });

  useEffect(() => {
    const auth = localStorage.getItem("admin_auth");
    if (!auth) {
      setLocation("/login");
      return;
    }
  }, [setLocation]);

  const addSponsor = () => {
    if (!newName || !newUrl) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please enter name and URL"
      });
      return;
    }
    
    addMutation.mutate({
      name: newName,
      description: newDescription,
      logo: "/placeholder.png",
      url: newUrl
    });
  };

  const removeSponsor = (id: string) => {
    deleteMutation.mutate(id);
  };

  const logout = () => {
    localStorage.removeItem("admin_auth");
    setLocation("/login");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your partners and sponsors</p>
        </div>
        <Button variant="ghost" onClick={logout} className="text-destructive hover:bg-destructive/10">
          <LogOut className="w-4 h-4 mr-2" /> Logout
        </Button>
      </div>

      <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Plus className="w-5 h-5 text-primary" /> Add New Sponsor
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Sponsor Name</label>
              <Input 
                placeholder="e.g. OperaGX" 
                value={newName} 
                onChange={e => setNewName(e.target.value)} 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Website URL</label>
              <Input 
                placeholder="https://..." 
                value={newUrl} 
                onChange={e => setNewUrl(e.target.value)} 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <Textarea 
              placeholder="Brief description of the sponsor..." 
              value={newDescription} 
              onChange={e => setNewDescription(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
          <Button onClick={addSponsor} className="w-full md:w-auto" disabled={addMutation.isPending}>
            {addMutation.isPending ? "Saving..." : "Save Sponsor"}
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Current Sponsors ({sponsors.length})</h2>
        <div className="grid gap-4">
          {sponsors.length === 0 ? (
            <p className="text-center py-10 text-muted-foreground border rounded-lg border-dashed">
              No sponsors added yet.
            </p>
          ) : (
            sponsors.map(sponsor => (
              <Card key={sponsor.id} className="hover:border-primary/30 transition-colors">
                <CardContent className="flex justify-between items-start p-6">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold">{sponsor.name}</h3>
                    <p className="text-sm text-muted-foreground max-w-md">{sponsor.description}</p>
                    <p className="text-xs text-primary truncate max-w-xs">{sponsor.url}</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-destructive hover:bg-destructive/10" 
                    onClick={() => removeSponsor(sponsor.id)}
                    disabled={deleteMutation.isPending}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
