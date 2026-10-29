package Task01.exercicio03;

public class Mago extends Personagem{
    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    public void setMana(int mana) {
        this.mana = mana;
    }

    @Override
    public void atacar(){
        if(this.mana <= 0){
            System.out.println("Você não consegue usar o especial agora pois está sem mana.");
            return;
        }

        this.mana--;
        System.out.println("Ataque especial! Você ainda tem " + this.mana + " de mana.");
    }
}
