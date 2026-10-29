package Task01.exercicio04;

import java.util.*;

public class Main {
    public static void main(String[] args) {

        ContaCorrente cc = new ContaCorrente("Pafúncio", 1001, 500.0, 300.0);
        ContaPoupanca cp = new ContaPoupanca("Ana Banana", 2002, 1000.0, 1.5);

        List<ContaBancaria> contas = new ArrayList<>();
        contas.add(cc);
        contas.add(cp);

        cc.depositar(200);
        System.out.println("\n--- Saque dentro do saldo ---");
        cc.sacar(400);

        System.out.println("\n--- Saque usando Cheque Especial ---");
        cc.sacar(500);

        System.out.println("\n--- Saque excedendo o limite ---");
        cc.sacar(200);


        cp.depositar(500);
        System.out.println("\n--- Aplicação de rendimento (1.5%) ---");
        cp.renderRendimento();

        System.out.println("\n--- Saque com saldo suficiente ---");
        cp.sacar(1000);

        System.out.println("\n--- Saque tentando saldo negativo ---");
        cp.sacar(1000);

        System.out.println("\n==================================");
        System.out.println("        RESUMO DAS CONTAS");
        System.out.println("==================================");
        for (ContaBancaria c : contas) {
            System.out.println("Titular: " + c.getTitular() + " | Conta: " + c.getNumeroConta() + " | Saldo: R$ " + c.getSaldo());
        }

    }
}
