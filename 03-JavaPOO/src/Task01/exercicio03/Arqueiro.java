package Task01.exercicio03;

public class Arqueiro extends Personagem{
    private double chanceCritico;

    public Arqueiro(String nome, int vida, int nivel, double chanceCritico) {
        super(nome, vida, nivel);
        this.chanceCritico = chanceCritico;
    }

    public double getChanceCritico() {
        return chanceCritico;
    }

    public void setChanceCritico(double chanceCritico) {
        this.chanceCritico = chanceCritico;
    }

    @Override
    public void atacar(){
        double sorteio = Math.random();

        if(sorteio < this.chanceCritico){
            System.out.println("ACERTO CRÍTICO! " + this.getNome() + " disparou uma flecha certeira no ponto fraco!");
        } else {
            System.out.println(this.getNome() + " disparou uma flecha normal.");
        }
    }
}
