package Task01.exercicio03;

import java.util.*;

public class Main {
    public static void main(String[] args) {
        Guerreiro guerreiro = new Guerreiro("Lord Pafúncio", 100, 5, 20);
        Mago mago = new Mago("Magana Banana", 60, 8, 2);
        Arqueiro arqueiro = new Arqueiro("Mafaldo atirador", 75, 6, 0.50);

        List<Personagem> grupo = new ArrayList<>();
        grupo.add(guerreiro);
        grupo.add(mago);
        grupo.add(arqueiro);

        System.out.println("=== O COMBATE COMEÇOU ===");

        for (int rodada = 1; rodada <= 3; rodada++) {
            System.out.println("\n--- RODADA " + rodada + " ---");

            for (Personagem heroi : grupo) {
                if (heroi.getVida() > 0) {
                    heroi.atacar();
                }
            }

            System.out.println("\n[Inimigos contra-atacam!]");
            guerreiro.receberDano(25);
            mago.receberDano(45);
            arqueiro.receberDano(30);
        }

        System.out.println("\n=== FIM DO COMBATE ===");
        System.out.println("\nEstado final do grupo:");
        for (Personagem heroi : grupo) {
            String status = heroi.getVida() > 0 ? "Sobreviveu (HP: " + heroi.getVida() + ")" : "Derrotado";
            System.out.println("- " + heroi.getNome() + ": " + status);
        }

    }
}
