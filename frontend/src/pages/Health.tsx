import axios from "axios";
import { useEffect, useState } from "react";

export default function Health() {
    const [status, setStatus] = useState<string>("loading...");

    useEffect(() => {
        axios
            .get<{ status: string }>("/api/health")
            .then((res) => setStatus(res.data.status))
            .catch(() => setStatus("unreachable"));
    }, []);

    return <p>status: {status}</p>;
}
