import CapaDura from '../../assets/capa_duranormal.png';
import CapaDuraOuro from '../../assets/capa_dura_ouro.png';
import AlbumPrata from '../../assets/albumprata.png';
import AlbumBrochura24 from '../../assets/albumbrochura-24pacotinhos.png';
import Brochura from '../../assets/brochura.png';
import Pacotinhos12 from '../../assets/12pacotinhos.png';
import PacotePromo from '../../assets/pacote.png';
import styles from './Produto.module.css';

const produtosData = [
    {
        id: 1,
        nome: 'Álbum Copa 2026 - Capa Dura Ouro',
        preco: 'R$ 69,90',
        imagem: CapaDuraOuro,
        categoria: 'Álbuns',
    },
    {
        id: 2,
        nome: 'Álbum Copa 2026 - Capa Dura Normal',
        preco: 'R$ 54,90',
        imagem: CapaDura,
        categoria: 'Álbuns',
    },
    {
        id: 3,
        nome: 'Álbum Copa 2026 Prata',
        preco: 'R$ 64,90',
        imagem: AlbumPrata,
        categoria: 'Álbuns',
    },
    {
        id: 4,
        nome: 'Álbum Brochura + 24 Figurinhas',
        preco: 'R$ 62,90',
        imagem: AlbumBrochura24,
        categoria: 'Álbuns',
    },
    {
        id: 5,
        nome: 'Brochura Oficial Copa 2026',
        preco: 'R$ 49,90',
        imagem: Brochura,
        categoria: 'Álbuns',
    },
    {
        id: 6,
        nome: 'Pack 12 Envelopes de Figurinhas',
        preco: 'R$ 40,00',
        imagem: Pacotinhos12,
        categoria: 'Figurinhas',
    },
    {
        id: 7,
        nome: 'Pacote Promocional de Figurinhas',
        preco: 'R$ 34,90',
        imagem: PacotePromo,
        categoria: 'Figurinhas',
    },
];

function Produto() {
    return (
        <section className={styles.container}>
            <h2 className={styles.titulo}>Nossa Seleção de Produtos</h2>
            <div className={styles.grid}>
                {produtosData.map((produto) => (
                    <div key={produto.id} className={styles.card}>
                        <div className={styles.tag}>{produto.categoria}</div>
                        <img src={produto.imagem} alt={produto.nome} className={styles.imagem} />
                        <h3 className={styles.nome}>{produto.nome}</h3>
                        <p className={styles.preco}>{produto.preco}</p>
                        <button className={styles.botao}>Adicionar à Seleção</button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Produto;
