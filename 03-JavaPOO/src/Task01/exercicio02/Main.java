package Task01.exercicio02;

import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        List<Veiculo> veiculos = new ArrayList<>();
        boolean continua = true;
        int op = 0;

        do {
            System.out.println("\n--- Menu da Frota ---");
            System.out.print("Deseja cadastrar um [1] Carro ou [2] Caminhão: ");
            op = scanner.nextInt();

            scanner.nextLine();

            switch (op) {
                case 1:
                    System.out.println("\n--- Cadastro do Carro ---");
                    System.out.print("Informe a marca: ");
                    String marcaCarro = scanner.nextLine();
                    System.out.print("Informe o modelo: ");
                    String modeloCarro = scanner.nextLine();
                    System.out.print("Ano de fabricação: ");
                    int anoCarro = scanner.nextInt();
                    System.out.print("Preço base: ");
                    double precoCarro = scanner.nextDouble();
                    System.out.print("Quantidade de portas: ");
                    int portasCarro = scanner.nextInt();
                    System.out.print("Tem ar condicionado? (true ou false): ");
                    boolean arCarro = scanner.nextBoolean();

                    scanner.nextLine();

                    veiculos.add(new Carro(marcaCarro, modeloCarro, anoCarro, precoCarro, portasCarro, arCarro));
                    System.out.println("Carro cadastrado com sucesso!");
                    break;

                case 2:
                    System.out.println("\n--- Cadastro do Caminhão ---");
                    System.out.print("Informe a marca: ");
                    String marcaCam = scanner.nextLine();
                    System.out.print("Informe o modelo: ");
                    String modeloCam = scanner.nextLine();
                    System.out.print("Ano de fabricação: ");
                    int anoCam = scanner.nextInt();
                    System.out.print("Preço base: ");
                    double precoCam = scanner.nextDouble();
                    System.out.print("Capacidade de carga (em toneladas): ");
                    double cargaCam = scanner.nextDouble();
                    System.out.print("Quantidade de eixos: ");
                    int eixosCam = scanner.nextInt();

                    scanner.nextLine();

                    veiculos.add(new Caminhao(marcaCam, modeloCam, anoCam, precoCam, cargaCam, eixosCam));
                    System.out.println("Caminhão cadastrado com sucesso!");
                    break;

                default:
                    System.out.println("Opção inválida! Tente novamente.");
                    break;
            }

            System.out.print("\nDeseja adicionar mais veículos? (S/N): ");
            String resposta = scanner.nextLine();

            if (resposta.equalsIgnoreCase("N")) {
                continua = false;
            }

        } while (continua);

        System.out.println("\n==================================");
        System.out.println("   RESUMO DA FROTA E IMPOSTOS");
        System.out.println("==================================");

        for (Veiculo v : veiculos) {
            System.out.println("Veículo: " + v.getMarca() + " " + v.getModelo());
            System.out.println("Ano: " + v.getAnoFabricacao() + " | Preço Base: R$ " + v.getPrecoBase());
            System.out.println("Imposto calculado: R$ " + v.calcularImposto());
            System.out.println("----------------------------------");
        }

        scanner.close();
    }
}
