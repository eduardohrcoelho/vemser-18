package Task01.exercicio05;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        Imovel [] portfolio = new Imovel[2];

        for(int i = 0; i < portfolio.length; i++){
            System.out.println("\nCadastrando imóvel " + (i + 1) + ":");
            System.out.print("Tipo ([1] Apartamento | [2] Casa): ");
            int opcao = scanner.nextInt();
            scanner.nextLine();

            System.out.print("Endereço: ");
            String endereco = scanner.nextLine();

            System.out.print("Área Total (m²): ");
            double areaTotal = scanner.nextDouble();

            System.out.print("Valor Base do Aluguel: R$ ");
            double valorBase = scanner.nextDouble();

            if (opcao == 1) {
                System.out.print("Número do Andar: ");
                int andar = scanner.nextInt();

                System.out.print("Valor do Condomínio: R$ ");
                double condominio = scanner.nextDouble();
                scanner.nextLine();

                portfolio[i] = new Apartamento(endereco, areaTotal, valorBase, andar, condominio);
            } else {
                System.out.print("Tamanho do Quintal (m²): ");
                double quintal = scanner.nextDouble();

                System.out.print("Possui piscina? (true/false): ");
                boolean piscina = scanner.nextBoolean();
                scanner.nextLine();

                portfolio[i] = new Casa(endereco, areaTotal, valorBase, quintal, piscina);
            }
        }

        System.out.println("\n==================================");
        System.out.println("     RELATÓRIO DE PORTFÓLIO       ");
        System.out.println("==================================");

        for(int i = 0; i < portfolio.length; i++){
            Imovel imovel = portfolio[i];

            System.out.println("Imóvel " + (i + 1) + ": " + imovel.getEndereco());
            System.out.println("Área Total: " + imovel.getAreaTotal() + " m²");
            System.out.println("Aluguel Base: R$ " + imovel.getValorBaseAluguel());
            System.out.println("Valor Total com Taxas: R$ " + imovel.calcularValorTotalLocacao());
            System.out.println("----------------------------------");

        }

    }
}
