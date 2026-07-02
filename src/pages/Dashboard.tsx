import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Stethoscope, Baby, Users, Ambulance } from "lucide-react";

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Gida (Home)</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">Mata masu juna biyu</CardTitle>
            <Users className="h-6 w-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">1,234</div>
            <p className="text-md text-muted-foreground">+20.1% daga watan da ya wuce</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">Zuwan ANC</CardTitle>
            <Stethoscope className="h-6 w-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">4,521</div>
            <p className="text-md text-muted-foreground">+180.1% daga watan da ya wuce</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">Haihuwa a Asibiti</CardTitle>
            <Baby className="h-6 w-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">892</div>
            <p className="text-md text-muted-foreground">+19% daga watan da ya wuce</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">Turawa</CardTitle>
            <Ambulance className="h-6 w-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">57</div>
            <p className="text-md text-muted-foreground">+2 daga watan da ya wuce</p>
          </CardContent>
        </Card>
      </div>
       <div className="mt-10">
        <h2 className="text-3xl font-bold mb-4">Ayyukan Kwanan nan</h2>
        <Card>
            <CardContent className="pt-6">
                <p className="text-muted-foreground text-lg">Babu ayyukan kwanan nan.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
