import { Model, Relation } from '@nozbe/watermelondb';
import { field, date, relation, immutableRelation } from '@nozbe/watermelondb/decorators';
import Post from './Post';

export default class Comment extends Model {
  static table = 'comments';
  static associations = {
    posts: { type: 'belongs_to', key: 'post_id' },
  };

  @field('body') body!: string;
  @field('post_id') postId!: string;
  @date('created_at') createdAt!: Date;
  @date('updated_at') updatedAt!: Date;

  @immutableRelation('posts', 'post_id') post!: Relation<Post>;
}
