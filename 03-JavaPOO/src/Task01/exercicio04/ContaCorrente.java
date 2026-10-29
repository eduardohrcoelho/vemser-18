package Task01.exercicio04;

public class ContaCorrente extends ContaBancaria{
    private double limite;

    public ContaCorrente(String titular, int numeroConta, double saldo, double limite) {
        super(titular, numeroConta, saldo);
        this.limite = limite;
    }

    public double getLimite() {
        return limite;
    }

    public void setLimite(double limite) {
        this.limite = limite;
    }

    @Override
    public void sacar(double valor) {
        if (valor > 0 && valor <= (this.getSaldo() + this.limite)) { // Valor máximo do saque é a soma do saldo com o limite pre estipulado
            super.sacar(valor);
        } else {
            System.out.println("Saque recusado! Valor excede o limite disponível (Saldo + Cheque Especial de R$ " + this.limite + ")");
        }
    }
}
