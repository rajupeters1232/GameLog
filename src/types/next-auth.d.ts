import "next-auth";
import "next-auth/jwt";

export type TipoUsuario = "GAMER" | "ADMIN";

declare module "next-auth" {
  interface Session {
    user: {
      id: number;
      name: string;
      email: string;
      tipoUsuario: TipoUsuario;
    };
  }

  interface User {
    id: number;
    name: string;
    email: string;
    tipoUsuario: TipoUsuario;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: number;
    tipoUsuario: TipoUsuario;
  }
}
