package Task01.exercicio03;

public class Personagem {
    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public int getVida() {
        return vida;
    }

    public void setVida(int vida) {
        this.vida = vida;
    }

    public int getNivel() {
        return nivel;
    }

    public void setNivel(int nivel) {
        this.nivel = nivel;
    }

    public void receberDano(int dano){
        this.vida -= dano;

        if (this.vida <= 0) {
            this.vida = 0;
            System.out.println(this.getNome() + " recebeu dano fatal e morreu!");
        } else {
            System.out.println(this.getNome() + " recebeu " + dano + " de dano. Vida atual: " + this.vida);
        }
    }

    public void atacar() {
        System.out.println(this.getNome() + " realizou um ataque físico padrão!");
    }
}
