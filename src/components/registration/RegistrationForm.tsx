import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Patient } from "@/types";
import { toast } from "sonner";
import { v4 as uuidv4 } from 'uuid';


const formSchema = z.object({
    name: z.string().min(2, "Sunan ya zama aƙalla haruffa 2."),
    age: z.string().min(1, "Shekarun haihuwa dole ne su kasance sama da 10."),
    phone: z.string().min(11, "Lambar waya dole ne ta zama lambobi 11.").max(11),
    husband_phone: z.string().optional(),
    village: z.string().min(2),
    ward: z.string().min(2),
    lga: z.string().min(2),
    address: z.string().min(5),
    occupation: z.string(),
    education: z.string(),
    parity: z.string(),
    gravidity: z.string(),
    lmp: z.string(),
    blood_group: z.string(),
    genotype: z.string(),
    risk_category: z.enum(["low", "high"]),
    insurance: z.string(),
    emergency_contact: z.string().min(11),
});

type FormValues = z.infer<typeof formSchema>;

interface RegistrationFormProps {
    setOpen: (open: boolean) => void;
}

export function RegistrationForm({ setOpen }: RegistrationFormProps) {
    const [patients, setPatients] = useLocalStorage<Patient[]>("patients", []);

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            age: "18",
            phone: "",
            husband_phone: "",
            village: "",
            ward: "",
            lga: "",
            address: "",
            occupation: "",
            education: "none",
            parity: "0",
            gravidity: "0",
            lmp: new Date().toISOString().split("T")[0],
            blood_group: "O+",
            genotype: "AA",
            risk_category: "low",
            insurance: "none",
            emergency_contact: "",
        },
    });

    function onSubmit(values: FormValues) {
        const edd = new Date(values.lmp);
        edd.setDate(edd.getDate() + 280);

        const newPatient: Patient = {
            id: uuidv4(),
            ...values,
            age: Number(values.age),
            parity: Number(values.parity),
            gravidity: Number(values.gravidity),
            edd: edd.toISOString().split("T")[0],
            registration_date: new Date().toISOString(),
            gps: "N/A" // Placeholder for now
        };

        setPatients([...patients, newPatient]);
        toast.success("An yi nasarar rijistar sabuwar mace mai ciki!");
        setOpen(false);
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6 p-1">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-lg">Cikakken Suna</FormLabel>
                            <FormControl>
                                <Input placeholder="Sunan mace" {...field} className="h-12 text-lg"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-lg">Shekaru</FormLabel>
                            <FormControl>
                                <Input type="number" placeholder="Shekarun mace" {...field} className="h-12 text-lg"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-lg">Lambar Waya</FormLabel>
                            <FormControl>
                                <Input placeholder="Lambar wayar mace" {...field} className="h-12 text-lg"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="husband_phone"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-lg">Lambar Wayar Miji</FormLabel>
                            <FormControl>
                                <Input placeholder="Lambar wayar miji (na zabi)" {...field} className="h-12 text-lg"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="village"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-lg">Gari/Kauye</FormLabel>
                            <FormControl>
                                <Input placeholder="Kauyen mace" {...field} className="h-12 text-lg"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="lga"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-lg">Karamar Hukuma</FormLabel>
                            <FormControl>
                                <Input placeholder="Karamar Hukumar mace" {...field} className="h-12 text-lg"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                        <FormItem className="md:col-span-2">
                            <FormLabel className="text-lg">Adireshi</FormLabel>
                            <FormControl>
                                <Input placeholder="Cikakken adreshi" {...field} className="h-12 text-lg"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="lmp"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-lg">Ranar Fara Al'ada ta Karshe (LMP)</FormLabel>
                            <FormControl>
                                <Input type="date" {...field} className="h-12 text-lg"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="parity"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-lg">Parity</FormLabel>
                            <FormControl>
                                <Input type="number" placeholder="Yawan haihuwa" {...field} className="h-12 text-lg"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="gravidity"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-lg">Gravidity</FormLabel>
                            <FormControl>
                                <Input type="number" placeholder="Yawan ciki" {...field} className="h-12 text-lg"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="risk_category"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-lg">Risk Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger className="h-12 text-lg">
                                        <SelectValue placeholder="Select risk category" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="low" className="text-lg">Low</SelectItem>
                                    <SelectItem value="high" className="text-lg">High</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="md:col-span-2 flex justify-end">
                    <Button type="submit" size="lg" className="text-xl p-6">Yi Rijista</Button>
                </div>
            </form>
        </Form>
    );
}
