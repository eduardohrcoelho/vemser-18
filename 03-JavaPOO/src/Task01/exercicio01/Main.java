package Task01.exercicio01;

public class Main {
    public static void main(String[] args) {
            Produto produtoPadrao = new Produto("Caneca", 50.0);
            ProdutoFisico cadeira = new ProdutoFisico("Cadeira de Escritório", 500.0, 12.5, 5.0);
            ProdutoDigital e_book = new ProdutoDigital("E-book Padrões de Projeto", 80.0, 25.0, 0.5);
            ProdutoPromocional monitor = new ProdutoPromocional("Monitor Ultrawide", 1200.0, 15.0);

            System.out.println("Produto: " + produtoPadrao.getNome() + " | Preço Final: R$ " + produtoPadrao.calcularPrecoFinal());
            System.out.println("Produto: " + cadeira.getNome() + " | Preço Final: R$ " + cadeira.calcularPrecoFinal());
            System.out.println("Produto: " + e_book.getNome() + " | Preço Final: R$ " + e_book.calcularPrecoFinal());
            System.out.println("Produto: " + monitor.getNome() + " | Preço Final: R$ " + monitor.calcularPrecoFinal());
    }
}
