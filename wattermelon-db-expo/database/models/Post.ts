import { Model } from '@nozbe/watermelondb';
import { field, date, children } from '@nozbe/watermelondb/decorators';
import { Associations } from '@nozbe/watermelondb/Model';

export default class Post extends Model {
  static table = 'posts';
  static associations: Associations = {
    comments: { type: 'has_many', foreignKey: 'post_id' },
  };

  @field('title') title!: string;
  @field('body') body!: string;
  @date('created_at') createdAt!: Date;
  @date('updated_at') updatedAt!: Date;

  @children('comments') comments: any;
}
