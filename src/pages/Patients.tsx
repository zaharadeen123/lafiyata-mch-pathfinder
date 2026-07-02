import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PlusCircle, User } from "lucide-react";
import { RegistrationForm } from "@/components/registration/RegistrationForm";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Patient } from "@/types";

export default function Patients() {
    const [open, setOpen] = useState(false);
    const [patients] = useLocalStorage<Patient[]>("patients", []);

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h1 className="text-4xl font-bold">Rijistar Mata Masu Ciki</h1>
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button size="lg" className="gap-2 text-xl p-6">
                            <PlusCircle className="h-6 w-6"/>
                            Sabuwar Rijista
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px] md:max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle className="text-3xl">Sabuwar Rijistar Mace Mai Ciki</DialogTitle>
                        </DialogHeader>
                        <RegistrationForm setOpen={setOpen} />
                    </DialogContent>
                </Dialog>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Jerin Marasa Lafiya</CardTitle>
                    <CardDescription>An sami marasa lafiya {patients.length}.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {patients.length > 0 ? (
                            patients.map((patient) => (
                                <div key={patient.id} className="flex items-center justify-between p-4 border rounded-lg">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full">
                                           <User className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-lg">{patient.name}</p>
                                            <p className="text-muted-foreground">{patient.village}</p>
                                        </div>
                                    </div>
                                    <Button variant="outline">Duba Cikakken Bayani</Button>
                                </div>
                            ))
                        ) : (
                             <p className="text-lg text-muted-foreground">Babu marasa lafiya da aka yi wa rijista tukuna.</p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
