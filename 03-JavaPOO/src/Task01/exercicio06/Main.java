package Task01.exercicio06;

import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        List<Ingresso> ingressos = new ArrayList<>();
        boolean continuar = true;

        while (continuar) {
            System.out.println("\nTipo de ingresso:");
            System.out.println("[1] Ingresso VIP");
            System.out.println("[2] Meia-Entrada");
            System.out.print("Escolha uma opção: ");
            int opcao = scanner.nextInt();
            scanner.nextLine();

            System.out.print("Nome do evento: ");
            String evento = scanner.nextLine();

            System.out.print("Preço base: R$ ");
            double precoBase = scanner.nextDouble();

            if (opcao == 1) {
                System.out.print("Valor adicional do camarote: R$ ");
                double camarote = scanner.nextDouble();

                System.out.print("Possui Open Bar? (true/false): ");
                boolean openBar = scanner.nextBoolean();
                scanner.nextLine();

                ingressos.add(new IngressoVIP(evento, precoBase, camarote, openBar));
            } else if (opcao == 2) {
                scanner.nextLine();
                System.out.print("Documento comprobatório (ex: Carteirinha/CPF): ");
                String doc = scanner.nextLine();

                System.out.print("Percentual de desconto (ex: 0.5 para 50%): ");
                double desconto = scanner.nextDouble();
                scanner.nextLine();

                ingressos.add(new IngressoMeia(evento, precoBase, doc, desconto));
            } else {
                System.out.println("Opção inválida!");
                scanner.nextLine();
            }

            System.out.print("\nDeseja adicionar outro ingresso? (S/N): ");
            String resposta = scanner.nextLine();
            if (resposta.equalsIgnoreCase("N")) {
                continuar = false;
            }

            System.out.println("\n==================================");
            System.out.println("      RESUMO DOS INGRESSOS        ");
            System.out.println("==================================");

            for (Ingresso ing : ingressos) {
                System.out.println("Evento: " + ing.getNomeEvento());
                System.out.println("Preço Base: R$ " + ing.getPrecoBase());
                System.out.println("Preço Final: R$ " + ing.calcularPrecoFinal());
                System.out.println("----------------------------------");
            }

        }
    }
}
