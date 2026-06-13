import { Response } from "express";
const clients = new Set<Response>();

export function addClient(res: Response) {
  clients.add(res);
}

export function removeClient(res: Response) {
  clients.delete(res);
}

export function poke() {
  for (const client of clients) {
    client.write("data: poke\n\n");
  }
}
