package Task01.exercicio03;

public class Guerreiro extends Personagem{
    private int armaduraExtra;

    public Guerreiro(String nome, int vida, int nivel, int armaduraExtra) {
        super(nome, vida, nivel);
        this.armaduraExtra = armaduraExtra;
    }

    public int getArmaduraExtra() {
        return armaduraExtra;
    }

    public void setArmaduraExtra(int armaduraExtra) {
        this.armaduraExtra = armaduraExtra;
    }

    @Override
    public void receberDano(int dano){
        if (this.armaduraExtra > 0) {

            // Se a armadura for mais forte que o golpe, a vida não é afetada
            if (this.armaduraExtra >= dano) {
                this.armaduraExtra -= dano;
                System.out.println(this.getNome() + " bloqueou o golpe! Armadura restante: " + this.armaduraExtra);
                return;
            } else {
                // Se o golpe for mais forte que a armadura, ela quebra e o resto do dano passa
                int danoRestante = dano - this.armaduraExtra;
                System.out.println("A armadura de " + this.getNome() + " foi destruída absorvendo " + this.armaduraExtra + " de dano!");

                this.armaduraExtra = 0;
                super.receberDano(danoRestante);
            }

        } else {
            // Caso o guerreiro não tenha mais armadura
            System.out.println(this.getNome() + " está sem armadura!");
            super.receberDano(dano);
        }
    }
}
